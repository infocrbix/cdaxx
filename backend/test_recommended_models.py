import os, traceback

OUTPUT = "recommended_models_output.txt"
with open(OUTPUT, "w", encoding="utf-8") as f:
    f.write("")

def write(msg):
    with open(OUTPUT, "a", encoding="utf-8") as f:
        f.write(msg + "\n")

from dotenv import load_dotenv
load_dotenv(override=True)
from google import genai

key = os.environ.get("GEMINI_API_KEY", "")
write(f"Key present: {bool(key)}")

# Models to test — from API error suggestions + stable candidates in list
candidates = [
    "gemini-3.8-flash",       # recommended by gemini-2.0-flash error
    "gemini-3.5-flash-lite",  # recommended by gemini-2.0-flash-lite error
    "gemini-2.5-flash",       # visible in list, stable name
    "gemini-2.5-pro",         # visible in list, stable name
    "gemini-2.5-flash-lite",  # visible in list
    "gemini-3.5-flash",       # visible in list
    "gemini-flash-latest",    # alias visible in list
]

write("\n=== Testing generateContent on each candidate ===")
working = []

for model_id in candidates:
    write(f"\nTesting: {model_id}")
    try:
        client = genai.Client(api_key=key)
        response = client.models.generate_content(
            model=model_id,
            contents="Reply with exactly: WORKING"
        )
        reply = (response.text or "").strip()[:100]
        write(f"  RESULT: SUCCESS | reply: {reply}")
        working.append(model_id)
    except Exception as e:
        err = str(e)[:200]
        write(f"  RESULT: FAILED | {err}")

write(f"\n=== Working models: {working} ===")
print(f"Done. Working models: {working}. See {OUTPUT}")
