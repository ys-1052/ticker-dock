# AI Agent Instructions for TickerDock

This document outlines critical architectural constraints and implementation invariants that AI agents must preserve when modifying the codebase.

## ⚠️ Code Invariants

### 1. Chrome Extension Origin & CORS
*   **Context:** Requests from Chrome extensions carry an origin of `chrome-extension://[extension-id]`.
*   **Rule:** The backend CORS middleware configuration in `backend/src/handler.py` must remain permissive (`allow_origins=["*"]`) or explicitly handle `chrome-extension://` schemes. Do not restrict it to standard web HTTP/HTTPS origins.

### 2. Client-Backend Schema Alignments
*   **Context:** The types defined in `extension/src/sidepanel/types/quote.ts` are strongly coupled with the JSON mapping logic in `backend/src/yfinance_client.py`.
*   **Rule:** Any additions to the quoting schema (such as new market indicators or period changes) must be updated simultaneously in both Python return structures and React/TypeScript definitions.

### 3. Memory Cache & Throttling
*   **Context:** To prevent rate limiting from Yahoo Finance, `backend/src/cache.py` implements a simple thread-safe TTL cache.
*   **Rule:** Ensure all API methods go through the `SimpleMemoryCache` key checks. Never bypass the cache for batch `/quotes` requests, especially when batch requests approach the maximum limit (20 symbols).

### 4. Extension Environment Detection
*   **Context:** `extension/src/sidepanel/lib/storage.ts` dynamically branches behavior depending on whether it is running as a packed extension (`chrome.storage` API) or in a Vite dev server (`localStorage`).
*   **Rule:** Never remove the `isExtensionEnvironment()` check or dry-run assumptions. Any storage-related changes must maintain both code branches so that developer verification in standard browsers remains functional.


