"""
Model discovery script — writes results to model_check_output.txt
Run from backend/ directory: python check_models.py
"""
import os, sys, traceback

OUTPUT_FILE = "model_check_output.txt"

def write(msg):
    with open(OUTPUT_FILE, "a", encoding="utf-8") as f:
        f.write(msg + "\n")

# Clear previous output
with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
    f.write("")

write("=== CDAX Model Discovery ===")

try:
    from dotenv import load_dotenv
    load_dotenv(override=True)
    write("dotenv loaded OK")
except Exception as e:
    write(f"dotenv ERROR: {e}")
    sys.exit(1)

key = os.environ.get("GEMINI_API_KEY", "")
write(f"Key present: {bool(key)} | length: {len(key)}")

if not key:
    write("ERROR: No API key found in .env")
    sys.exit(1)

try:
    from google import genai
    write("google-genai imported OK")
except Exception as e:
    write(f"Import ERROR: {e}")
    sys.exit(1)

# --- Test 1: Direct generateContent with gemini-1.5-flash ---
write("\n--- Test 1: gemini-1.5-flash generateContent ---")
try:
    client = genai.Client(api_key=key)
    response = client.models.generate_content(
        model="gemini-1.5-flash",
        contents="Say hello in one word."
    )
    write(f"gemini-1.5-flash: SUCCESS | reply: {response.text[:80]}")
except Exception as e:
    write(f"gemini-1.5-flash: FAILED | error: {e}")

# --- Test 2: gemini-2.0-flash ---
write("\n--- Test 2: gemini-2.0-flash generateContent ---")
try:
    client2 = genai.Client(api_key=key)
    response2 = client2.models.generate_content(
        model="gemini-2.0-flash",
        contents="Say hello in one word."
    )
    write(f"gemini-2.0-flash: SUCCESS | reply: {response2.text[:80]}")
except Exception as e:
    write(f"gemini-2.0-flash: FAILED | error: {e}")

# --- Test 3: gemini-2.0-flash-lite ---
write("\n--- Test 3: gemini-2.0-flash-lite generateContent ---")
try:
    client3 = genai.Client(api_key=key)
    response3 = client3.models.generate_content(
        model="gemini-2.0-flash-lite",
        contents="Say hello in one word."
    )
    write(f"gemini-2.0-flash-lite: SUCCESS | reply: {response3.text[:80]}")
except Exception as e:
    write(f"gemini-2.0-flash-lite: FAILED | error: {e}")

# --- Test 4: gemini-1.5-pro ---
write("\n--- Test 4: gemini-1.5-pro generateContent ---")
try:
    client4 = genai.Client(api_key=key)
    response4 = client4.models.generate_content(
        model="gemini-1.5-pro",
        contents="Say hello in one word."
    )
    write(f"gemini-1.5-pro: SUCCESS | reply: {response4.text[:80]}")
except Exception as e:
    write(f"gemini-1.5-pro: FAILED | error: {e}")

# --- Test 5: List available models ---
write("\n--- Test 5: List models ---")
try:
    client5 = genai.Client(api_key=key)
    models = list(client5.models.list())
    write(f"Total models: {len(models)}")
    for m in models:
        name = getattr(m, 'name', 'unknown')
        display = getattr(m, 'display_name', '')
        methods = getattr(m, 'supported_generation_methods', [])
        write(f"  {name} | {display} | methods: {methods}")
except Exception as e:
    write(f"List models ERROR: {e}")
    write(traceback.format_exc())

write("\n=== Done ===")
print("Script complete. Check model_check_output.txt for results.")
