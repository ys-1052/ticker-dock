# TickerDock

**TickerDock** is a lightweight, modern stock watchlist Chrome extension that sits in your browser's side panel. It tracks live stock prices, regular/extended hours (Pre/Post-Market), and visualizes 5-day history via custom SVG sparklines.

## Repository Structure

```text
ticker-dock/
  ├── extension/       # Chrome Extension (Vite, React, TypeScript, Tailwind CSS v4)
  ├── backend/         # Statless Backend API (FastAPI, Python, yfinance, cache)
  ├── docs/            # Product design documentation
  └── README.md        # General instructions
```

## Quick Start

We provide a `Makefile` to simplify dependencies installation, local development, and code quality checks.

### 1. Installation

Install both backend Python requirements and frontend npm dependencies:

```bash
make install
```

### 2. Run Local Servers

Open two terminal tabs/sessions:

*   **Terminal 1 (Backend FastAPI Server):**
    ```bash
    make dev-backend
    ```
    *Runs on `http://localhost:8080`.*

*   **Terminal 2 (Frontend Dev with Browser Fallback):**
    ```bash
    make dev-extension
    ```
    *Runs on `http://localhost:5173/sidepanel.html` (interacts with backend via localStorage).*

### 3. Lint and Format

Ensure code quality before committing changes:

*   **Format code** (Ruff auto-fixes/reformats Python, Prettier auto-formats TS/CSS/HTML):
    ```bash
    make format
    ```
*   **Lint check** (Ruff checks Python, Oxlint checks TS/React):
    ```bash
    make lint
    ```

---

## Load as Chrome Extension

1. Build production assets:
   ```bash
   make build-extension
   ```
2. Open Google Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** in the top-left and select the `extension/dist` directory.
5. Click the **TickerDock** extension icon to open the side panel!
