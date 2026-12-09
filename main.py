from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import tiktoken

app = FastAPI()

# Your exact tokenizer from main-compressed.py
tokenizer = tiktoken.get_encoding("cl100k_base")

class TextData(BaseModel):
    text: str

@app.post("/tokenize")
def tokenize_text(data: TextData):
    encode = tokenizer.encode(data.text)
    token_list = [t.decode('utf-8', errors='replace') for t in tokenizer.decode_tokens_bytes(encode)]
    
    return {
        "tokens": token_list,
        "encode": encode,
        "token_count": len(encode),
        "char_count": len(data.text)
    }

# Connect your frontend folder
app.mount("/", StaticFiles(directory="static", html=True), name="static")
