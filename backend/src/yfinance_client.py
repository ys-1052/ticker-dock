import yfinance as yf
from concurrent.futures import ThreadPoolExecutor
from typing import List, Dict, Any, Tuple, Optional
import datetime
import traceback
import math


def sanitize_float(value: Any) -> Optional[float]:
    """Convert float values to None if they are nan or inf (not JSON-serializable)."""
    if value is None:
        return None
    try:
        f = float(value)
        if math.isnan(f) or math.isinf(f):
            return None
        return f
    except (TypeError, ValueError):
        return None


def fetch_single_quote(
    symbol: str, period: str, interval: str, include_extended_hours: bool
) -> Tuple[Dict[str, Any], Any]:
    """
    Fetch quote data and history for a single ticker symbol.
    Returns (quote_dict, error_object).
    """
    try:
        ticker = yf.Ticker(symbol)
        info = ticker.info

        # Determine name
        name = info.get("longName") or info.get("shortName") or symbol
        currency = info.get("currency", "USD")

        # Market states: PRE, REGULAR, POST, CLOSED, etc.
        market_state = info.get("marketState", "UNKNOWN")

        # Primary market values
        reg_price = info.get("regularMarketPrice")
        reg_prev_close = info.get("regularMarketPreviousClose") or info.get(
            "previousClose"
        )
        reg_change = info.get("regularMarketChange")
        reg_change_pct = info.get("regularMarketChangePercent")

        # Extended hours values
        pre_price = info.get("preMarketPrice") if include_extended_hours else None
        pre_change = info.get("preMarketChange") if include_extended_hours else None
        pre_change_pct = (
            info.get("preMarketChangePercent") if include_extended_hours else None
        )

        post_price = info.get("postMarketPrice") if include_extended_hours else None
        post_change = info.get("postMarketChange") if include_extended_hours else None
        post_change_pct = (
            info.get("postMarketChangePercent") if include_extended_hours else None
        )

        # Determine display prices based on session priority
        display_price = None
        display_change = None
        display_change_percent = None
        display_session = "UNKNOWN"

        if include_extended_hours and market_state == "PRE" and pre_price is not None:
            display_price = pre_price
            display_change = pre_change
            display_change_percent = pre_change_pct
            display_session = "PRE"
        elif (
            include_extended_hours and market_state == "POST" and post_price is not None
        ):
            display_price = post_price
            display_change = post_change
            display_change_percent = post_change_pct
            display_session = "POST"
        elif market_state == "REGULAR" and reg_price is not None:
            display_price = reg_price
            display_change = reg_change
            display_change_percent = reg_change_pct
            display_session = "REGULAR"
        else:
            # CLOSED or other states
            # Use regular market prices as baseline
            display_price = reg_price if reg_price is not None else reg_prev_close
            display_change = reg_change
            display_change_percent = reg_change_pct
            display_session = "CLOSED" if market_state == "CLOSED" else "UNKNOWN"

        # Safe parsing helper for change percentage (yfinance pct is sometimes 0-100, sometimes 0-1)
        # We align with percentage values (e.g. 1.25 for 1.25%).
        # Standard yfinance provides values like 1.25 (which is 1.25%). We verify if we need adjustments.

        # History parsing for mini chart
        history_points = []
        try:
            # Map frontend periods to yfinance supported periods/intervals
            query_period = period
            query_interval = interval

            if period == "1d":
                query_period = "1d"
                query_interval = "5m"
            elif period == "2w":
                query_period = "1mo"
                query_interval = "1d"

            hist = ticker.history(period=query_period, interval=query_interval)

            if not hist.empty:
                # If period is 2w, filter data points within the last 14 days
                if period == "2w":
                    cutoff_date = datetime.datetime.now(
                        datetime.timezone.utc
                    ) - datetime.timedelta(days=14)
                    # Convert to datetime index with timezone info if not present
                    if hist.index.tz is None:
                        hist.index = hist.index.tz_localize("UTC")
                    hist = hist[hist.index >= cutoff_date]

                for timestamp, row in hist.iterrows():
                    close_val = row.get("Close")
                    close_float = sanitize_float(close_val)
                    if close_float is not None:
                        # Convert Timestamp to ISO string
                        dt_str = timestamp.isoformat()
                        history_points.append(
                            {"datetime": dt_str, "close": close_float}
                        )
        except Exception as he:
            # We don't want history fetch failure to fail the whole quote
            print(f"Error fetching history for {symbol}: {he}")

        quote_data = {
            "symbol": symbol,
            "name": name,
            "currency": currency,
            "displayPrice": sanitize_float(display_price),
            "displayChange": sanitize_float(display_change),
            "displayChangePercent": sanitize_float(display_change_percent),
            "displaySession": display_session,
            "regularMarketPrice": sanitize_float(reg_price),
            "regularMarketPreviousClose": sanitize_float(reg_prev_close),
            "regularMarketChange": sanitize_float(reg_change),
            "regularMarketChangePercent": sanitize_float(reg_change_pct),
            "preMarketPrice": sanitize_float(pre_price),
            "preMarketChange": sanitize_float(pre_change),
            "preMarketChangePercent": sanitize_float(pre_change_pct),
            "postMarketPrice": sanitize_float(post_price),
            "postMarketChange": sanitize_float(post_change),
            "postMarketChangePercent": sanitize_float(post_change_pct),
            "marketState": market_state,
            "lastUpdated": datetime.datetime.now(datetime.timezone.utc).isoformat(),
            "history": history_points,
        }
        return quote_data, None

    except Exception as e:
        print(f"Error fetching quote for {symbol}: {e}")
        traceback.print_exc()
        return {}, {"symbol": symbol, "error": str(e)}


def fetch_quotes(
    symbols: List[str],
    period: str = "5d",
    interval: str = "1d",
    include_extended_hours: bool = True,
) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """
    Fetch quotes for multiple symbols concurrently.
    """
    quotes = []
    errors = []

    # Cap at 20 symbols
    symbols = symbols[:20]

    # Fetch in parallel to ensure fast response times
    max_workers = min(len(symbols) or 1, 10)
    with ThreadPoolExecutor(max_workers=max_workers) as executor:
        futures = [
            executor.submit(
                fetch_single_quote, symbol, period, interval, include_extended_hours
            )
            for symbol in symbols
        ]

        for future in futures:
            quote, err = future.result()
            if err:
                errors.append(err)
            else:
                quotes.append(quote)

    return quotes, errors
