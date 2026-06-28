import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
}) => {
  return (
    <div className="mx-4 my-2 p-3.5 rounded-xl bg-rose-50 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-950/30 flex gap-3 text-rose-700 dark:text-rose-400">
      <div className="shrink-0 mt-0.5">
        <AlertTriangle size={16} />
      </div>
      <div className="flex-1 flex flex-col gap-1.5 min-w-0">
        <p className="text-xs font-semibold leading-normal">
          Failed to retrieve prices
        </p>
        <p className="text-[11px] leading-normal opacity-90 truncate-2-lines break-all">
          {message}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="self-start inline-flex items-center gap-1 mt-1 text-[10px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-300 hover:opacity-80 active:scale-95 transition-all"
          >
            <RefreshCw size={10} />
            Retry
          </button>
        )}
      </div>
    </div>
  );
};
