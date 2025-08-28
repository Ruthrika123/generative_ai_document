from fastapi import FastAPI
from pydantic import BaseModel
from analyzer import analyze_code
from doc_generator import generate_doc

app = FastAPI()

class CodeRequest(BaseModel):
    code: str
    language: str = "python"

@app.post("/analyze")
def analyze(req: CodeRequest):
    return analyze_code(req.code)

@app.post("/generate-docs")
def generate_docs(req: CodeRequest):
    docstring = generate_doc(req.code, req.language)
    return {"docstring": docstring}
