from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import tiktoken

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(title="LLM Token Visualizer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

tokenizer = tiktoken.get_encoding("cl100k_base")


class TextData(BaseModel):
    text: str


@app.post("/tokenize")
def tokenize_text(data: TextData):
    """Tokenize input text with cl100k_base and return decoded tokens, IDs, and counts."""
    encode = tokenizer.encode(data.text)
    token_list = [
        t.decode("utf-8", errors="replace")
        for t in tokenizer.decode_tokens_bytes(encode)
    ]

    return {
        "tokens": token_list,
        "encode": encode,
        "token_count": len(encode),
        "char_count": len(data.text),
    }


@app.get("/")
def serve_index():
    """Serve the frontend HTML page."""
    return FileResponse(BASE_DIR / "index.html")


@app.get("/style.css")
def serve_css():
    """Serve the frontend stylesheet."""
    return FileResponse(BASE_DIR / "style.css")


@app.get("/script.js")
def serve_js():
    """Serve the frontend JavaScript file."""
    return FileResponse(BASE_DIR / "script.js")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="127.0.0.1", port=8000)
