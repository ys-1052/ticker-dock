import React from "react";
import { X, ExternalLink } from "lucide-react";
import { Quote } from "../types/quote";
import { MiniChart } from "./MiniChart";
import {
  formatPrice,
  formatChange,
  formatChangePercent,
  formatSymbolName,
} from "../lib/format";

interface StockCardProps {
  quote: Quote;
  onRemove: (symbol: string) => void;
}

export const StockCard: React.FC<StockCardProps> = ({ quote, onRemove }) => {
  const {
    symbol,
    name,
    currency,
    displayPrice,
    displayChange,
    displayChangePercent,
    displaySession,
    regularMarketPrice,
    regularMarketPreviousClose,
    history,
  } = quote;

  const isPositive = (displayChange ?? 0) >= 0;
  const changeColor =
    (displayChange ?? 0) > 0
      ? "text-emerald-600 dark:text-emerald-400"
      : (displayChange ?? 0) < 0
        ? "text-rose-600 dark:text-rose-400"
        : "text-slate-500 dark:text-slate-400";

  // Build subtext explaining the market session details
  const renderSessionDetails = () => {
    const formattedRegClose = formatPrice(regularMarketPrice, currency);

    switch (displaySession) {
      case "PRE":
        return (
          <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></span>
              Pre-Market
            </span>
            <span>Close: {formattedRegClose}</span>
          </div>
        );
      case "POST":
        return (
          <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
              After Hours
            </span>
            <span>Reg Close: {formattedRegClose}</span>
          </div>
        );
      case "CLOSED":
        return (
          <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            <span>Market Closed</span>
            <span>
              Prev Close: {formatPrice(regularMarketPreviousClose, currency)}
            </span>
          </div>
        );
      case "REGULAR":
        return (
          <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            <span className="inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Regular Session
            </span>
          </div>
        );
      default:
        return (
          <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-medium">
            <span>Market Status: {displaySession}</span>
          </div>
        );
    }
  };

  // Google Finance URL for detailed view
  const financeUrl = symbol.endsWith(".T")
    ? `https://www.google.com/finance/quote/${symbol.replace(".T", ":TYO")}`
    : `https://www.google.com/finance/quote/${symbol}:NASDAQ`; // fallback to NASDAQ, or NYSE depending on exchange, Google Finance resolves symbols well

  return (
    <div className="group relative px-4 py-3.5 bg-white dark:bg-transparent hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors duration-150">
      {/* Top Header Row: Symbol & Company Name & Remove Button */}
      <div className="flex justify-between items-start">
        <div className="flex flex-col min-w-0 pr-6">
          <a
            href={financeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-slate-950 dark:text-slate-50 text-sm hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {symbol}
            <ExternalLink
              size={10}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </a>
          <span
            className="text-[11px] text-slate-400 dark:text-slate-500 font-medium truncate mt-0.5"
            title={name}
          >
            {formatSymbolName(name)}
          </span>
        </div>

        {/* Small hover delete button */}
        <button
          onClick={() => onRemove(symbol)}
          className="absolute top-3 right-3 p-1 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 opacity-0 group-hover:opacity-100 transition-all duration-150 active:scale-90"
          title={`Remove ${symbol}`}
        >
          <X size={13} />
        </button>
      </div>

      {/* Main Stats Row: Price, Change Badge, Mini Chart */}
      <div className="flex justify-between items-end my-2.5">
        <div className="flex flex-col gap-0.5">
          <div className="text-lg font-black tracking-tight text-slate-950 dark:text-slate-50 tabular-nums">
            {formatPrice(displayPrice, currency)}
          </div>
          <div
            className={`inline-flex items-center gap-1 text-[11px] font-bold tabular-nums ${changeColor}`}
          >
            <span>{formatChange(displayChange, currency)}</span>
            <span>({formatChangePercent(displayChangePercent)})</span>
          </div>
        </div>

        {/* Sparkline mini chart */}
        <div className="shrink-0 pl-4">
          <MiniChart history={history} isPositive={isPositive} />
        </div>
      </div>

      {/* Footer Row: Session Info */}
      <div className="mt-2 pt-2 border-t border-slate-100/50 dark:border-slate-800/30">
        {renderSessionDetails()}
      </div>
    </div>
  );
};
