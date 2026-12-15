import { SITE, ENQUIRY_TYPES } from "../config/site";

// Sends the enquiry to the Google Apps Script web app. The payload keeps the
// original fields (name, phone, email, courseName, message) so the existing
// script keeps working; `type` and `source` are extra fields.
export async function submitEnquiry({ type = "enquiry", name, phone, email, courseName, message }) {
  const label = (ENQUIRY_TYPES[type] || ENQUIRY_TYPES.enquiry).label;
  const payload = {
    name,
    phone,
    email,
    courseName,
    message: `[${label}] ${message || ""}`.trim(),
    type,
    source: typeof window !== "undefined" ? window.location.pathname : "",
  };

  // no-cors: the response cannot be read, so a thrown error means a network failure.
  await fetch(SITE.scriptUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
}
