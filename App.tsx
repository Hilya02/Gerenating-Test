
import React, { useState, useEffect, useCallback } from 'react';
import { Poll as PollType } from './types';
import { fetchPoll, submitVote } from './store/poll-actions';
import LoadingSpinner from './components/LoadingSpinner';
import Poll from './components/Poll';
import PollResults from './components/PollResults';

enum AppState {
  LOADING,
  VOTING,
  SUBMITTING,
  RESULTS,
  ERROR,
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOADING);
  const [poll, setPoll] = useState<PollType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadPoll = useCallback(async () => {
    try {
      setAppState(AppState.LOADING);
      const pollData = await fetchPoll();
      setPoll(pollData);
      setAppState(AppState.VOTING);
    } catch (err) {
      setError('Failed to load the poll. Please try refreshing the page.');
      setAppState(AppState.ERROR);
    }
  }, []);

  useEffect(() => {
    loadPoll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVote = async (optionId: string) => {
    if (!poll) return;
    setAppState(AppState.SUBMITTING);
    try {
      await submitVote(poll.id, optionId);
      // Refetch poll data to show updated results
      const updatedPollData = await fetchPoll();
      setPoll(updatedPollData);
      setAppState(AppState.RESULTS);
    } catch (err) {
      setError('There was an error submitting your vote. Please try again.');
      setAppState(AppState.ERROR); // Or revert to VOTING state
    }
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.LOADING:
        return <LoadingSpinner />;
      case AppState.VOTING:
      case AppState.SUBMITTING:
        return poll ? <Poll poll={poll} onVote={handleVote} isSubmitting={appState === AppState.SUBMITTING} /> : <LoadingSpinner />;
      case AppState.RESULTS:
        return poll ? <PollResults poll={poll} /> : <LoadingSpinner />;
      case AppState.ERROR:
        return (
          <div className="text-center">
            <p className="text-red-400 text-xl font-semibold">{error}</p>
            <button
              onClick={loadPoll}
              className="mt-4 py-2 px-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-lg transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-900 font-sans">
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
          Live Poll
        </h1>
        <p className="text-slate-400 mt-2">Cast your vote and see instant results</p>
      </header>
      <main className="w-full max-w-2xl bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl shadow-slate-950/50 border border-slate-700">
        <div className="min-h-[200px] flex items-center justify-center">
          {renderContent()}
        </div>
      </main>
      <footer className="mt-8 text-slate-500 text-sm">
        <p>Built with React, TypeScript, and Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;
