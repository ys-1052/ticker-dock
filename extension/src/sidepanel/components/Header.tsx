import React from "react";
import { RefreshCw, Settings, TrendingUp } from "lucide-react";
import { formatLastUpdated } from "../lib/format";

interface HeaderProps {
  lastUpdated: string | null;
  isLoading: boolean;
  onRefresh: () => void;
  showSettings: boolean;
  onToggleSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lastUpdated,
  isLoading,
  onRefresh,
  showSettings,
  onToggleSettings,
}) => {
  return (
    <header className="sticky top-0 z-30 flex flex-col px-4 py-3 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-600 text-white">
            <TrendingUp size={14} className="transform rotate-12" />
          </div>
          <h1 className="text-base font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
            TickerDock
          </h1>
        </div>

        <div className="flex items-center gap-1">
          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            className={`p-1.5 rounded-lg transition-all active:scale-90 ${
              isLoading
                ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            } disabled:opacity-70`}
            title="Refresh prices"
          >
            <RefreshCw
              size={15}
              className={
                isLoading
                  ? "animate-spin"
                  : "transition-transform duration-300 hover:rotate-180"
              }
            />
          </button>

          {/* Settings Button */}
          <button
            onClick={onToggleSettings}
            className={`p-1.5 rounded-lg transition-all active:scale-90 ${
              showSettings
                ? "text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/50"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
            title="Settings"
          >
            <Settings size={15} />
          </button>
        </div>
      </div>

      {/* Last Updated Timestamp */}
      <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400 dark:text-slate-500 font-medium">
        <span>Watchlist Status</span>
        <span className="tabular-nums">
          Last updated: {formatLastUpdated(lastUpdated)}
        </span>
      </div>
    </header>
  );
};
