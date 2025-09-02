
import { Poll } from '../types';

let mockPoll: Poll = {
  id: 'poll-123',
  question: 'What is your favorite frontend framework for 2024?',
  options: [
    { id: 'opt-1', text: 'React', votes: 150 },
    { id: 'opt-2', text: 'Vue', votes: 95 },
    { id: 'opt-3', text: 'Svelte', votes: 78 },
    { id: 'opt-4', text: 'Angular', votes: 45 },
  ],
  totalVotes: 368,
};

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const fetchPollApi = async (): Promise<Poll> => {
  console.log('API: Fetching poll...');
  await delay(1000);
  console.log('API: Poll fetched successfully.');
  return Promise.resolve({ ...mockPoll });
};

export const submitVoteApi = async (pollId: string, optionId: string): Promise<boolean> => {
  console.log(`API: Submitting vote for option ${optionId} in poll ${pollId}...`);
  await delay(750);

  if (pollId !== mockPoll.id) {
    console.error('API Error: Poll not found.');
    return Promise.reject(new Error('Poll not found'));
  }

  const optionIndex = mockPoll.options.findIndex(opt => opt.id === optionId);
  if (optionIndex === -1) {
    console.error('API Error: Option not found.');
    return Promise.reject(new Error('Option not found'));
  }

  mockPoll.options[optionIndex].votes += 1;
  mockPoll.totalVotes += 1;

  console.log('API: Vote submitted successfully.');
  return Promise.resolve(true);
};
