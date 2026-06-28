.PHONY: install dev-backend dev-extension build-extension lint format clean

# Install all dependencies for both frontend and backend
install:
	pip3 install -r backend/requirements.txt
	cd extension && npm install

# Run backend development server locally (FastAPI)
dev-backend:
	python3 backend/src/local_server.py

# Run extension development server (Vite browser fallback)
dev-extension:
	cd extension && npm run dev

# Build the Chrome extension ready for loading (production)
build-extension:
	cd extension && npm run build

# Run lint checks on both backend (ruff) and extension (oxlint)
lint:
	ruff check backend
	cd extension && npm run lint

# Automatically format both backend (ruff) and extension (prettier)
format:
	ruff check --fix backend
	ruff format backend
	cd extension && npm run format

# Clean up build artifacts and temporary files
clean:
	rm -rf extension/dist
	rm -rf extension/node_modules
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type d -name ".ruff_cache" -exec rm -rf {} +
