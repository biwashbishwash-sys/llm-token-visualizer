# LLM Token & Cost Visualizer

Interactive web app built with **FastAPI**, **Python (`tiktoken`)**, and **JavaScript** to visualize LLM tokenization (`cl100k_base`), match repeated token IDs by color, inspect raw token IDs and decoded token lists, and estimate real-time API costs across popular AI models.

## Features

- **Real-time tokenization** powered by OpenAI's `tiktoken` (`cl100k_base` encoding) via a FastAPI backend.
- **Color-coded token pills** where identical token IDs consistently share the same color, with hover tooltips showing each token's ID and visible space (`·`) / newline (`↵`) markers.
- **Multiple output views**: view **All Outputs**, **Visualized Tokens**, **Raw Token IDs**, or **Decoded Token List** individually.
- **Live cost estimation** across models:
  - GPT-4o ($2.50 / 1M tokens)
  - Claude 3.5 Sonnet ($3.00 / 1M tokens)
  - Gemini 1.5 Pro ($1.25 / 1M tokens)
  - GPT-4o Mini ($0.15 / 1M tokens)
- **Live statistics** for token count, character count, and estimated input cost.
- **CORS enabled** on the FastAPI backend so the frontend works both when served directly by FastAPI and when opened separately (e.g., via VS Code Live Server or a static file server).

## Project Structure

```text
llm-token-visualizer/
├── index.html        # Frontend HTML structure
├── style.css         # Styling for layout, token pills, and controls
├── script.js         # Frontend logic, API requests, and cost calculation
├── main.py           # FastAPI backend, /tokenize endpoint, CORS, and static file routes
├── requirements.txt  # Python dependencies (fastapi, uvicorn, tiktoken)
├── .gitignore        # Standard Python gitignore
└── README.md
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/biwashbishwash-sys/llm-token-visualizer.git
   cd llm-token-visualizer
   ```

2. **Create and activate a virtual environment (recommended)**
   ```bash
   # Windows (PowerShell)
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1

   # macOS / Linux
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

### Option 1: Run FastAPI (serves both API and frontend)

Start the FastAPI server on port `8000`:

```bash
uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```

Or run directly with Python:

```bash
python main.py
```

Then open your browser to:

```text
http://127.0.0.1:8000
```

### Option 2: Run the frontend separately

With the FastAPI backend running at `http://127.0.0.1:8000`, you can also open `index.html` directly in your browser or serve it via VS Code Live Server / `python -m http.server 5500`. `script.js` targets `http://127.0.0.1:8000/tokenize` and `CORSMiddleware` is enabled in `main.py`.

## API Reference

### `POST /tokenize`

**Request body:**
```json
{
  "text": "Hello world!"
}
```

**Response:**
```json
{
  "tokens": ["Hello", " world", "!"],
  "encode": [9906, 1917, 0],
  "token_count": 3,
  "char_count": 12
}
```
