import React from "react";
import { Quote } from "../types/quote";
import { StockCard } from "./StockCard";
import { EmptyState } from "./EmptyState";

interface WatchlistProps {
  quotes: Quote[];
  onRemove: (symbol: string) => void;
  onAddSampleTickers: () => void;
}

export const Watchlist: React.FC<WatchlistProps> = ({
  quotes,
  onRemove,
  onAddSampleTickers,
}) => {
  if (quotes.length === 0) {
    return <EmptyState onAddSampleTickers={onAddSampleTickers} />;
  }

  return (
    <div className="flex flex-col overflow-y-auto flex-1 bg-slate-50 dark:bg-transparent">
      {quotes.map((quote, index) => (
        <div
          key={quote.symbol}
          className={`${
            index < quotes.length - 1
              ? "border-b border-slate-200 dark:border-slate-700/60"
              : ""
          }`}
        >
          <StockCard quote={quote} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
};
