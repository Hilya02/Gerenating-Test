// Fix: Import Jest's global functions to resolve TypeScript errors about missing types.
import { describe, it, expect, jest, beforeEach } from '@jest/globals';
import { fetchPoll, submitVote } from './poll-actions';
import { fetchPollApi, submitVoteApi } from '../services/pollApi';
import { Poll } from '../types';

// Mock the entire API service module
jest.mock('../services/pollApi');

// Create typed mock functions
const mockedFetchPollApi = fetchPollApi as jest.MockedFunction<typeof fetchPollApi>;
const mockedSubmitVoteApi = submitVoteApi as jest.MockedFunction<typeof submitVoteApi>;

describe('poll-actions', () => {

  beforeEach(() => {
    // Reset mocks before each test
    mockedFetchPollApi.mockClear();
    mockedSubmitVoteApi.mockClear();
  });

  describe('fetchPoll', () => {
    it('should fetch poll data successfully and return it', async () => {
      const mockPollData: Poll = {
        id: 'poll-123',
        question: 'Test Question',
        options: [{ id: 'opt-1', text: 'Test Option', votes: 10 }],
        totalVotes: 10,
      };
      mockedFetchPollApi.mockResolvedValue(mockPollData);

      const poll = await fetchPoll();

      expect(fetchPollApi).toHaveBeenCalledTimes(1);
      expect(poll).toEqual(mockPollData);
    });

    it('should throw an error if the API call fails', async () => {
      const errorMessage = 'Network Error';
      mockedFetchPollApi.mockRejectedValue(new Error(errorMessage));

      await expect(fetchPoll()).rejects.toThrow(errorMessage);
      expect(fetchPollApi).toHaveBeenCalledTimes(1);
    });
  });

  describe('submitVote', () => {
    it('should submit a vote successfully and return true', async () => {
      const pollId = 'poll-123';
      const optionId = 'opt-1';
      mockedSubmitVoteApi.mockResolvedValue(true);

      const result = await submitVote(pollId, optionId);

      expect(submitVoteApi).toHaveBeenCalledWith(pollId, optionId);
      expect(submitVoteApi).toHaveBeenCalledTimes(1);
      expect(result).toBe(true);
    });

    it('should throw an error if vote submission fails', async () => {
      const pollId = 'poll-123';
      const optionId = 'opt-2';
      const errorMessage = 'Invalid Option';
      mockedSubmitVoteApi.mockRejectedValue(new Error(errorMessage));

      await expect(submitVote(pollId, optionId)).rejects.toThrow(errorMessage);
      expect(submitVoteApi).toHaveBeenCalledWith(pollId, optionId);
      expect(submitVoteApi).toHaveBeenCalledTimes(1);
    });
  });
});