import uvicorn
import os
import sys

# Add parent directory of 'src' to python path to allow absolute imports
current_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(current_dir)
if parent_dir not in sys.path:
    sys.path.append(parent_dir)

if __name__ == "__main__":
    print("Starting TickerDock Local Backend Server...")
    # Running uvicorn with module string
    # We specify "src.handler:app" since we run from 'apps/backend'
    uvicorn.run("src.handler:app", host="0.0.0.0", port=8080, reload=True)
