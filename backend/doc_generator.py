import os
import openai
from dotenv import load_dotenv

load_dotenv()
OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
if OPENAI_API_KEY:
    openai.api_key = OPENAI_API_KEY

def generate_doc(function_code: str, language: str = 'python'):
    """Generate a docstring using OpenAI's API. If API key is not set, return a placeholder."""
    prompt = f"Generate a high-quality {language} docstring for the following code. Include Args, Returns and a short example:\n\n{function_code}"
    if not OPENAI_API_KEY:
        return "[OPENAI_API_KEY not set] Placeholder docstring. Set OPENAI_API_KEY in environment to enable real generation."
    try:
        resp = openai.ChatCompletion.create(
            model='gpt-4',
            messages=[{'role':'user','content':prompt}],
            max_tokens=512,
            temperature=0.2
        )
        return resp.choices[0].message['content'].strip()
    except Exception as e:
        return f"[error calling OpenAI] {e}"
