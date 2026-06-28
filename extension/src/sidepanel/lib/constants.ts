import { Settings } from "../types/settings";

export const DEFAULT_SYMBOLS = ["AAPL", "MSFT", "AAOI", "7203.T"];

export const DEFAULT_SETTINGS: Settings = {
  refreshIntervalSeconds: 60,
  chartPeriod: "5d",
  chartInterval: "1d",
  theme: "system",
  showExtendedHours: true,
};

// Toggle to local or your deployed AWS Lambda URL
export const BACKEND_API_URL = "http://localhost:8080/quotes";
