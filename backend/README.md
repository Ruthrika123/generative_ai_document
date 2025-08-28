# Backend (FastAPI) for AI Code Agent

## Quick start

1. Create a virtualenv and install requirements:
   ```bash
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```

2. Copy `.env.example` to `.env` and set `OPENAI_API_KEY`.

3. Run the server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

Endpoints:
- `POST /generate-docs`  body: {"code": "...", "language": "python"}
- `POST /analyze`  body: {"code": "..."}
