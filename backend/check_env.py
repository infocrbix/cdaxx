import os
from dotenv import load_dotenv
load_dotenv(override=True)

out = []
out.append(f"GEMINI_MODEL={os.environ.get('GEMINI_MODEL','NOT SET')}")
out.append(f"FRONTEND_ORIGIN={os.environ.get('FRONTEND_ORIGIN','NOT SET')}")
out.append(f"MAX_HISTORY_TURNS={os.environ.get('MAX_HISTORY_TURNS','NOT SET')}")
out.append(f"SESSION_TIMEOUT_SECONDS={os.environ.get('SESSION_TIMEOUT_SECONDS','NOT SET')}")
out.append(f"KEY_PRESENT={bool(os.environ.get('GEMINI_API_KEY',''))}")
out.append(f"KEY_LENGTH={len(os.environ.get('GEMINI_API_KEY',''))}")

with open("env_check_output.txt", "w") as f:
    f.write("\n".join(out))
print("done")
