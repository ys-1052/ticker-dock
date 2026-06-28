import React from "react";
import { Settings } from "../types/settings";
import { Moon, Sun, Monitor, Calendar, Eye } from "lucide-react";

interface SettingsPanelProps {
  settings: Settings;
  onUpdateSettings: (settings: Settings) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onUpdateSettings,
}) => {
  const handleToggleExtendedHours = () => {
    onUpdateSettings({
      ...settings,
      showExtendedHours: !settings.showExtendedHours,
    });
  };

  const handleChangePeriod = (period: "1d" | "2w" | "5d" | "1mo" | "3mo") => {
    onUpdateSettings({
      ...settings,
      chartPeriod: period,
    });
  };

  const handleChangeTheme = (theme: "system" | "light" | "dark") => {
    onUpdateSettings({
      ...settings,
      theme,
    });
  };

  return (
    <div className="p-4 border-b border-slate-100 dark:border-slate-900 bg-slate-50/70 dark:bg-slate-900/30 flex flex-col gap-4 animate-slide-down">
      {/* 1. Theme Configuration */}
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Theme
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-900/80 p-0.5 rounded-lg border border-slate-200/50 dark:border-slate-800/40">
          {(["light", "dark", "system"] as const).map((t) => {
            const isActive = settings.theme === t;
            const Icon = t === "light" ? Sun : t === "dark" ? Moon : Monitor;
            return (
              <button
                key={t}
                onClick={() => handleChangeTheme(t)}
                className={`py-1 flex items-center justify-center gap-1 rounded-md text-xs font-bold transition-all capitalize active:scale-95 ${
                  isActive
                    ? "bg-white text-slate-950 dark:bg-slate-800 dark:text-slate-50 shadow-xs"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Icon size={12} />
                <span>{t}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Chart Period */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Calendar size={14} className="text-slate-400 dark:text-slate-500" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Mini Chart Period
          </span>
        </div>
        <div className="flex gap-1 flex-wrap justify-end">
          {(["1d", "2w", "5d", "1mo", "3mo"] as const).map((p) => {
            const isActive = settings.chartPeriod === p;
            const label: Record<string, string> = {
              "1d": "1D",
              "2w": "2W",
              "5d": "5D",
              "1mo": "1M",
              "3mo": "3M",
            };
            return (
              <button
                key={p}
                onClick={() => handleChangePeriod(p)}
                className={`px-2 py-1 rounded-lg text-xs font-bold transition-all active:scale-95 ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {label[p]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Extended Hours Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <Eye size={14} className="text-slate-400 dark:text-slate-500" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              Extended Hours
            </span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 pl-5">
            Show pre-market &amp; after-hours prices
          </span>
        </div>
        <button
          onClick={handleToggleExtendedHours}
          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            settings.showExtendedHours
              ? "bg-indigo-600"
              : "bg-slate-200 dark:bg-slate-800"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              settings.showExtendedHours ? "translate-x-4" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
};
