export type DisplaySession = "REGULAR" | "PRE" | "POST" | "CLOSED" | "UNKNOWN";

export type PricePoint = {
  datetime: string;
  close: number;
};

export type Quote = {
  symbol: string;
  name?: string;
  currency?: string;

  displayPrice: number | null;
  displayChange: number | null;
  displayChangePercent: number | null;
  displaySession: DisplaySession;

  regularMarketPrice: number | null;
  regularMarketPreviousClose: number | null;
  regularMarketChange: number | null;
  regularMarketChangePercent: number | null;

  preMarketPrice: number | null;
  preMarketChange: number | null;
  preMarketChangePercent: number | null;

  postMarketPrice: number | null;
  postMarketChange: number | null;
  postMarketChangePercent: number | null;

  marketState?: string;
  lastUpdated: string;
  history: PricePoint[];
};
