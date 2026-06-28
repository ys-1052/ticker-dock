import { Quote } from "../types/quote";
import { BACKEND_API_URL } from "./constants";

export type APIResponse = {
  quotes: Quote[];
  errors: { symbol: string; error: string }[];
};

export const fetchQuotesFromAPI = async (
  symbols: string[],
  period: "1d" | "2w" | "5d" | "1mo" | "3mo",
  includeExtendedHours: boolean,
): Promise<APIResponse> => {
  if (symbols.length === 0) {
    return { quotes: [], errors: [] };
  }

  const queryParams = new URLSearchParams({
    symbols: symbols.join(","),
    period: period,
    interval: "1d",
    includeExtendedHours: includeExtendedHours ? "true" : "false",
  });

  const response = await fetch(`${BACKEND_API_URL}?${queryParams.toString()}`);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API error: ${response.status} - ${errorText}`);
  }

  return (await response.json()) as APIResponse;
};
