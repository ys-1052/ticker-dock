/**
 * Format price with correct currency symbol
 */
export const formatPrice = (
  price: number | null | undefined,
  currency: string = "USD",
): string => {
  if (price === null || price === undefined) return "—";

  const formatter = new Intl.NumberFormat(
    currency === "JPY" ? "ja-JP" : "en-US",
    {
      style: "currency",
      currency: currency,
      minimumFractionDigits: currency === "JPY" ? 0 : 2,
      maximumFractionDigits: currency === "JPY" ? 0 : 2,
    },
  );
  return formatter.format(price);
};

/**
 * Format absolute price change with "+" or "-" sign
 */
export const formatChange = (
  change: number | null | undefined,
  currency: string = "USD",
): string => {
  if (change === null || change === undefined) return "—";

  const sign = change > 0 ? "+" : "";
  const formatted = formatPrice(Math.abs(change), currency);
  return `${sign}${change < 0 ? "-" : ""}${formatted}`;
};

/**
 * Format change percentage (e.g. +1.45%)
 */
export const formatChangePercent = (
  percent: number | null | undefined,
): string => {
  if (percent === null || percent === undefined) return "—";

  const sign = percent > 0 ? "+" : "";
  return `${sign}${percent.toFixed(2)}%`;
};

/**
 * Clean up symbol name display (truncate if too long)
 */
export const formatSymbolName = (
  name: string | undefined,
  maxLen: number = 24,
): string => {
  if (!name) return "";
  if (name.length <= maxLen) return name;
  return name.substring(0, maxLen) + "...";
};

/**
 * Format relative time for "Last updated" indicator
 */
export const formatLastUpdated = (
  dateString: string | null | undefined,
): string => {
  if (!dateString) return "Never";
  try {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  } catch {
    return "Never";
  }
};
