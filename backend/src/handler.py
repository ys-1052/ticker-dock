from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from mangum import Mangum

from .yfinance_client import fetch_quotes
from .cache import SimpleMemoryCache

app = FastAPI(title="TickerDock Backend API")

# Setup CORS for Chrome extension accessibility
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "*"
    ],  # Allows all origins (essential for chrome-extension:// origins)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Instantiate memory cache (TTL = 60 seconds)
cache = SimpleMemoryCache(default_ttl=60)


@app.get("/quotes")
def get_quotes(
    symbols: str = Query(..., description="Comma-separated list of symbols (max 20)"),
    period: str = Query("5d", description="Historical period for chart (5d, 1mo, 3mo)"),
    interval: str = Query("1d", description="Historical interval (1d)"),
    includeExtendedHours: bool = Query(
        True, description="Include pre/post market values"
    ),
):
    # Validation
    symbol_list = [s.strip().upper() for s in symbols.split(",") if s.strip()]
    if not symbol_list:
        raise HTTPException(status_code=400, detail="No valid symbols provided")

    if len(symbol_list) > 20:
        raise HTTPException(status_code=400, detail="Maximum of 20 symbols allowed")

    # Allowed period and interval checks
    allowed_periods = ["1d", "2w", "5d", "1mo", "3mo"]
    if period not in allowed_periods:
        raise HTTPException(
            status_code=400, detail=f"Period must be one of {allowed_periods}"
        )

    if interval != "1d":
        raise HTTPException(status_code=400, detail="Interval must be '1d'")

    # Generate Cache Key
    # Sort symbols for cache consistency
    sorted_symbols = ",".join(sorted(symbol_list))
    cache_key = f"{sorted_symbols}:{period}:{interval}:{includeExtendedHours}"

    # Read from cache
    cached_response = cache.get(cache_key)
    if cached_response is not None:
        return cached_response

    # Fetch fresh quotes
    try:
        quotes, errors = fetch_quotes(
            symbols=symbol_list,
            period=period,
            interval=interval,
            include_extended_hours=includeExtendedHours,
        )
    except Exception as e:
        raise HTTPException(
            status_code=503, detail=f"Failed to retrieve prices: {str(e)}"
        )

    response_data = {"quotes": quotes, "errors": errors}

    # Write to cache
    cache.set(cache_key, response_data)

    return response_data


@app.get("/health")
def health_check():
    return {"status": "ok"}


# AWS Lambda Handler
handler = Mangum(app)
