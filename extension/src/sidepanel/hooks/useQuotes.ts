import { useState, useCallback, useRef, useEffect } from "react";
import { fetchQuotesFromAPI } from "../lib/api";
import { Quote } from "../types/quote";
import { Settings } from "../types/settings";

export const useQuotes = (
  symbols: string[],
  settings: Settings,
  onQuotesFetched: (quotes: Quote[], timestamp: string) => void,
) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Keep a mutable reference of the fetch callback to avoid re-creating refreshQuotes
  const onQuotesFetchedRef = useRef(onQuotesFetched);
  useEffect(() => {
    onQuotesFetchedRef.current = onQuotesFetched;
  }, [onQuotesFetched]);

  const refreshQuotes = useCallback(async () => {
    if (symbols.length === 0) {
      onQuotesFetchedRef.current([], new Date().toISOString());
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetchQuotesFromAPI(
        symbols,
        settings.chartPeriod,
        settings.showExtendedHours,
      );

      const timestamp = new Date().toISOString();
      onQuotesFetchedRef.current(response.quotes, timestamp);

      if (response.errors && response.errors.length > 0) {
        // We got some errors for specific symbols, we can log them or set a warning
        const failedSymbols = response.errors.map((e) => e.symbol).join(", ");
        console.warn(`Failed to fetch some symbols: ${failedSymbols}`);
      }
    } catch (e: any) {
      console.error("Failed to fetch quotes:", e);
      setError(
        e.message || "An unexpected error occurred while fetching quotes.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [symbols, settings.chartPeriod, settings.showExtendedHours]);

  return {
    isLoading,
    error,
    refreshQuotes,
  };
};
