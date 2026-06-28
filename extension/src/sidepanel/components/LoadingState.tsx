import React from "react";

export const LoadingState: React.FC = () => {
  // Renders 3 skeleton cards to match UI layout
  return (
    <div className="flex flex-col gap-3 p-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-900/40 flex flex-col gap-3 animate-pulse"
        >
          {/* Header row skeleton */}
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1.5">
              <div className="h-4 w-12 bg-slate-200 dark:bg-slate-800 rounded"></div>
              <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded"></div>
            </div>
            <div className="h-4 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
          </div>

          {/* Middle row skeleton */}
          <div className="flex justify-between items-end">
            <div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded"></div>
            <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded"></div>
          </div>

          {/* Footer session label skeleton */}
          <div className="h-3 w-28 bg-slate-200 dark:bg-slate-800 rounded"></div>
        </div>
      ))}
    </div>
  );
};
