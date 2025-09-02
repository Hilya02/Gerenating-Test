
import { fetchPollApi, submitVoteApi } from '../services/pollApi';
import { Poll } from '../types';

export const fetchPoll = async (): Promise<Poll> => {
  try {
    const poll = await fetchPollApi();
    return poll;
  } catch (error) {
    console.error('Failed to fetch poll in action', error);
    throw error;
  }
};

export const submitVote = async (pollId: string, optionId: string): Promise<boolean> => {
  try {
    const success = await submitVoteApi(pollId, optionId);
    return success;
  } catch (error) {
    console.error('Failed to submit vote in action', error);
    throw error;
  }
};
