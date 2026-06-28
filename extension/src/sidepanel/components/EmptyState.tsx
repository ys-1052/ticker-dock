import React from "react";
import { TrendingUp, Plus } from "lucide-react";

interface EmptyStateProps {
  onAddSampleTickers: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  onAddSampleTickers,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-500 mb-4 animate-pulse">
        <TrendingUp size={24} />
      </div>
      <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-1">
        Watchlist is empty
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 max-w-[200px]">
        Add your favorite stock symbols to start tracking market trends.
      </p>
      <button
        onClick={onAddSampleTickers}
        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-400 dark:hover:bg-indigo-950 transition-colors"
      >
        <Plus size={14} />
        Add Default Symbols
      </button>
    </div>
  );
};
