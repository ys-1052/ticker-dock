export type Settings = {
  refreshIntervalSeconds: number;
  chartPeriod: "1d" | "2w" | "5d" | "1mo" | "3mo";
  chartInterval: "1d";
  theme: "system" | "light" | "dark";
  showExtendedHours: boolean;
};
