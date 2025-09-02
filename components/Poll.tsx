
import React, { useState } from 'react';
import { Poll as PollType } from '../types';

interface PollProps {
  poll: PollType;
  onVote: (optionId: string) => void;
  isSubmitting: boolean;
}

const Poll: React.FC<PollProps> = ({ poll, onVote, isSubmitting }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOption) {
      onVote(selectedOption);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-center mb-8 text-slate-100">{poll.question}</h2>
      <form onSubmit={handleSubmit}>
        <div className="space-y-4 mb-8">
          {poll.options.map((option) => (
            <label
              key={option.id}
              className={`flex items-center p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer ${
                selectedOption === option.id
                  ? 'bg-sky-900/50 border-cyan-400'
                  : 'bg-slate-800 border-slate-700 hover:border-slate-500'
              }`}
            >
              <input
                type="radio"
                name="poll-option"
                value={option.id}
                checked={selectedOption === option.id}
                onChange={() => setSelectedOption(option.id)}
                className="w-5 h-5 text-cyan-500 bg-slate-700 border-slate-600 focus:ring-cyan-600 focus:ring-2"
              />
              <span className="ml-4 text-lg text-slate-200">{option.text}</span>
            </label>
          ))}
        </div>
        <button
          type="submit"
          disabled={!selectedOption || isSubmitting}
          className="w-full py-3 px-4 bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-colors duration-200 flex items-center justify-center"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submitting...
            </>
          ) : (
            'Submit Vote'
          )}
        </button>
      </form>
    </div>
  );
};

export default Poll;
