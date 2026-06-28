import React, { useState, useRef } from "react";
import { Plus, HelpCircle, Loader2 } from "lucide-react";
import { fetchQuotesFromAPI } from "../lib/api";

interface AddSymbolFormProps {
  onAdd: (symbol: string) => void;
  existingSymbols: string[];
}

export const AddSymbolForm: React.FC<AddSymbolFormProps> = ({
  onAdd,
  existingSymbols,
}) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formattedSymbol = input.trim().toUpperCase();

    if (!formattedSymbol) return;

    if (existingSymbols.includes(formattedSymbol)) {
      setError(`${formattedSymbol} is already in your watchlist.`);
      return;
    }

    if (existingSymbols.length >= 20) {
      setError("Maximum limit of 20 symbols reached.");
      return;
    }

    // Validate symbol against backend API
    setIsValidating(true);
    setError(null);
    try {
      const response = await fetchQuotesFromAPI([formattedSymbol], "5d", false);
      const quote = response.quotes[0];

      // A valid ticker will return a regularMarketPrice
      if (
        !quote ||
        quote.regularMarketPrice === null ||
        quote.regularMarketPrice === undefined
      ) {
        setError(`"${formattedSymbol}" is not a valid ticker symbol.`);
        return;
      }

      // Valid — add to watchlist
      onAdd(formattedSymbol);
      setInput("");
      setError(null);
      inputRef.current?.focus();
    } catch {
      setError(
        "Could not validate symbol. Check your connection and try again.",
      );
    } finally {
      setIsValidating(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (error) setError(null);
  };

  const isLimitReached = existingSymbols.length >= 20;
  const isDisabled = isLimitReached || isValidating;

  return (
    <div className="p-4 border-t border-slate-100 dark:border-slate-900 bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            disabled={isDisabled}
            placeholder={
              isLimitReached
                ? "Limit of 20 reached"
                : "Add symbol (e.g. AAPL, 7203.T)"
            }
            className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:opacity-50 disabled:bg-slate-100 dark:disabled:bg-slate-900/80 transition-all font-semibold"
          />
        </div>
        <button
          type="submit"
          disabled={!input.trim() || isDisabled}
          className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-all active:scale-95 shrink-0 min-w-[56px]"
        >
          {isValidating ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <>
              <Plus size={14} />
              <span>Add</span>
            </>
          )}
        </button>
      </form>

      {/* Symbol Tip */}
      <div className="flex items-center gap-1 mt-2 text-[10px] text-slate-400 dark:text-slate-500 font-medium">
        <HelpCircle size={10} />
        <span>Use suffixes for international markets (e.g., .T for Tokyo)</span>
      </div>

      {/* Validation Error */}
      {error && (
        <p className="mt-2 text-[10px] font-semibold text-rose-500 animate-fade-in">
          {error}
        </p>
      )}
    </div>
  );
};
