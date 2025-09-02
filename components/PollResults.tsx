
import React from 'react';
import { Poll } from '../types';

interface PollResultsProps {
  poll: Poll;
}

const PollResults: React.FC<PollResultsProps> = ({ poll }) => {
  const sortedOptions = [...poll.options].sort((a, b) => b.votes - a.votes);

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-center mb-6 text-slate-100">{poll.question}</h2>
      <div className="space-y-4">
        {sortedOptions.map((option) => {
          const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0;
          return (
            <div key={option.id} className="w-full">
              <div className="flex justify-between mb-1 text-slate-300">
                <span className="font-medium">{option.text}</span>
                <span className="font-medium">{option.votes} votes ({percentage.toFixed(1)}%)</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-4 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      <p className="text-center mt-6 text-slate-400 font-semibold">Total Votes: {poll.totalVotes}</p>
    </div>
  );
};

export default PollResults;
