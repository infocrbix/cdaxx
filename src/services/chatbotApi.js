const BACKEND_URL = process.env.REACT_APP_CHATBOT_API_URL || "http://localhost:8000";
const BASE = `${BACKEND_URL}/api/chatbot`;

async function _handle(res) {
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || err.message || `Server error: ${res.status}`);
  }
  return res.json();
}

export async function startChatbot(sessionId) {
  return _handle(await fetch(`${BASE}/start`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId || null }),
  }));
}

export async function chatbotMessage(sessionId, message, option) {
  return _handle(await fetch(`${BASE}/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, message, option }),
  }));
}

export async function saveEnquiry(sessionId) {
  return _handle(await fetch(`${BASE}/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId }),
  }));
}

export async function listEnquiries() {
  return _handle(await fetch(`${BASE}/enquiries`));
}
