import { useState, useEffect, useCallback } from "react";
import { storage } from "../lib/storage";
import { DEFAULT_SYMBOLS, DEFAULT_SETTINGS } from "../lib/constants";
import { Settings } from "../types/settings";
import { Quote } from "../types/quote";

export const useStorage = () => {
  const [symbols, setSymbols] = useState<string[]>([]);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [lastQuotes, setLastQuotes] = useState<Quote[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isStorageLoading, setIsStorageLoading] = useState(true);

  // Initialize storage
  useEffect(() => {
    const initStorage = async () => {
      try {
        const storedSymbols = await storage.sync.get<string[]>(
          "symbols",
          DEFAULT_SYMBOLS,
        );
        const storedSettings = await storage.sync.get<Settings>(
          "settings",
          DEFAULT_SETTINGS,
        );
        const storedQuotes = await storage.local.get<Quote[]>("lastQuotes", []);
        const storedUpdated = await storage.local.get<string | null>(
          "lastUpdated",
          null,
        );

        setSymbols(storedSymbols);
        setSettings(storedSettings);
        setLastQuotes(storedQuotes);
        setLastUpdated(storedUpdated);
      } catch (e) {
        console.error("Failed to load storage values:", e);
      } finally {
        setIsStorageLoading(false);
      }
    };

    initStorage();
  }, []);

  // Update symbols
  const updateSymbols = useCallback(async (newSymbols: string[]) => {
    setSymbols(newSymbols);
    await storage.sync.set("symbols", newSymbols);
  }, []);

  // Update settings
  const updateSettings = useCallback(async (newSettings: Settings) => {
    setSettings(newSettings);
    await storage.sync.set("settings", newSettings);
  }, []);

  // Update quotes and last updated timestamp
  const updateQuotesInStorage = useCallback(
    async (quotes: Quote[], timestamp: string) => {
      setLastQuotes(quotes);
      setLastUpdated(timestamp);
      await storage.local.set("lastQuotes", quotes);
      await storage.local.set("lastUpdated", timestamp);
    },
    [],
  );

  return {
    symbols,
    settings,
    lastQuotes,
    lastUpdated,
    isStorageLoading,
    updateSymbols,
    updateSettings,
    updateQuotesInStorage,
  };
};
