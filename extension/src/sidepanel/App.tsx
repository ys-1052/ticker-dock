import React, { useState, useEffect, useRef } from "react";
import { useStorage } from "./hooks/useStorage";
import { useQuotes } from "./hooks/useQuotes";
import { Header } from "./components/Header";
import { SettingsPanel } from "./components/SettingsPanel";
import { Watchlist } from "./components/Watchlist";
import { AddSymbolForm } from "./components/AddSymbolForm";
import { LoadingState } from "./components/LoadingState";
import { ErrorMessage } from "./components/ErrorMessage";
import { DEFAULT_SYMBOLS } from "./lib/constants";

const App: React.FC = () => {
  const {
    symbols,
    settings,
    lastQuotes,
    lastUpdated,
    isStorageLoading,
    updateSymbols,
    updateSettings,
    updateQuotesInStorage,
  } = useStorage();

  const [showSettings, setShowSettings] = useState(false);

  // Hook for quotes logic
  const { isLoading, error, refreshQuotes } = useQuotes(
    symbols,
    settings,
    updateQuotesInStorage,
  );

  // Fetch once on open (when storage finishes loading)
  const initialFetchDone = useRef(false);
  useEffect(() => {
    if (!isStorageLoading && symbols.length > 0 && !initialFetchDone.current) {
      initialFetchDone.current = true;
      refreshQuotes();
    }
  }, [isStorageLoading, symbols, refreshQuotes]);

  // Re-fetch immediately when data-affecting settings change
  const prevChartPeriod = useRef(settings.chartPeriod);
  const prevShowExtendedHours = useRef(settings.showExtendedHours);
  useEffect(() => {
    if (isStorageLoading) return;
    const periodChanged = prevChartPeriod.current !== settings.chartPeriod;
    const extendedChanged =
      prevShowExtendedHours.current !== settings.showExtendedHours;
    if (periodChanged || extendedChanged) {
      prevChartPeriod.current = settings.chartPeriod;
      prevShowExtendedHours.current = settings.showExtendedHours;
      refreshQuotes();
    }
  }, [
    settings.chartPeriod,
    settings.showExtendedHours,
    isStorageLoading,
    refreshQuotes,
  ]);

  // Theme Sync effect
  useEffect(() => {
    const root = window.document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const applyTheme = () => {
      if (settings.theme === "dark") {
        root.classList.add("dark");
      } else if (settings.theme === "light") {
        root.classList.remove("dark");
      } else {
        // system theme fallback
        if (mediaQuery.matches) {
          root.classList.add("dark");
        } else {
          root.classList.remove("dark");
        }
      }
    };

    applyTheme();

    // Listen to system theme changes if theme is set to 'system'
    const handleSystemThemeChange = () => {
      if (settings.theme === "system") {
        applyTheme();
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, [settings.theme]);

  // Actions
  const handleAddSymbol = (symbol: string) => {
    if (!symbols.includes(symbol)) {
      updateSymbols([...symbols, symbol]);
      // Immediately fetch quotes to show the new symbol without manual refresh
      refreshQuotes();
    }
  };

  const handleRemoveSymbol = (symbolToRemove: string) => {
    const updatedSymbols = symbols.filter((s) => s !== symbolToRemove);
    updateSymbols(updatedSymbols);

    // Also remove the quote from lastQuotes cache to immediately clear it from UI
    const updatedQuotes = lastQuotes.filter((q) => q.symbol !== symbolToRemove);
    updateQuotesInStorage(
      updatedQuotes,
      lastUpdated || new Date().toISOString(),
    );
  };

  const handleAddSampleTickers = () => {
    updateSymbols(DEFAULT_SYMBOLS);
  };

  // Render Logic
  const hasCachedData = lastQuotes.length > 0;
  const isInitialLoading = isStorageLoading || (isLoading && !hasCachedData);

  return (
    <div className="flex flex-col w-[400px] h-[800px] bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 overflow-hidden font-sans shadow-lg">
      {/* App Header */}
      <Header
        lastUpdated={lastUpdated}
        isLoading={isLoading}
        onRefresh={refreshQuotes}
        showSettings={showSettings}
        onToggleSettings={() => setShowSettings(!showSettings)}
      />

      {/* Settings slide-down area */}
      {showSettings && (
        <SettingsPanel settings={settings} onUpdateSettings={updateSettings} />
      )}

      {/* Main Watchlist Body */}
      {error && <ErrorMessage message={error} onRetry={refreshQuotes} />}

      {isInitialLoading ? (
        <LoadingState />
      ) : (
        <Watchlist
          quotes={lastQuotes}
          onRemove={handleRemoveSymbol}
          onAddSampleTickers={handleAddSampleTickers}
        />
      )}

      {/* Add Ticker Symbol Form */}
      {!isStorageLoading && (
        <AddSymbolForm onAdd={handleAddSymbol} existingSymbols={symbols} />
      )}
    </div>
  );
};

export default App;
