import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { courses } from "../data/courses";
import { ENQUIRY_TYPES, whatsappUrl } from "../config/site";
import { submitEnquiry } from "../utils/submitEnquiry";
import { btnPrimary, btnWhatsApp, inputCls } from "./ui";

// One simple form used everywhere (contact, demo, brochure, webinar, course pages).
// Only the essentials are required: name, phone, email and course of interest.
export default function EnquiryForm({ type = "enquiry", course = "", onDone, idPrefix = "enq" }) {
  const cfg = ENQUIRY_TYPES[type] || ENQUIRY_TYPES.enquiry;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (fd.get("website")) {
      setDone({ name: "", course: "" });
      return;
    }

    const data = {
      type,
      name: (fd.get("name") || "").trim(),
      phone: (fd.get("phone") || "").trim(),
      email: (fd.get("email") || "").trim(),
      courseName: fd.get("courseName"),
      message: (fd.get("message") || "").trim(),
    };

    setLoading(true);
    setError("");
    try {
      await submitEnquiry(data);
      setDone({ name: data.name, course: data.courseName });
      form.reset();
    } catch (err) {
      console.error("Enquiry error:", err);
      setError("We could not send your request. Check your connection and try again, or message us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    const first = done.name.split(" ")[0];
    return (
      <div role="status" className="text-center py-6">
        <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" aria-hidden="true" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {first ? `Thanks, ${first}. We've got your request.` : "We've got your request."}
        </h3>
        <p className="text-gray-600 mb-6">
          Our team will reply by email or WhatsApp
          {done.course ? ` about ${done.course}` : ""}. Need an answer sooner? Message us on WhatsApp.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={whatsappUrl(`Hi CDAXX, I just sent a ${cfg.label.toLowerCase()}${done.course ? ` for ${done.course}` : ""}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={btnWhatsApp}
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Chat on WhatsApp
          </a>
          {onDone && (
            <button type="button" onClick={onDone} className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100">
              Close
            </button>
          )}
        </div>
      </div>
    );
  }

  const id = (n) => `${idPrefix}-${type}-${n}`;

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4" noValidate={false}>
      <div>
        <label htmlFor={id("name")} className="block text-sm font-medium text-gray-700 mb-1">Name</label>
        <input id={id("name")} type="text" name="name" required maxLength={100} autoComplete="name" className={inputCls} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={id("phone")} className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
          <input
            id={id("phone")}
            type="tel"
            name="phone"
            required
            inputMode="numeric"
            pattern="[0-9]{10}"
            maxLength={10}
            autoComplete="tel-national"
            title="Enter a 10-digit phone number"
            placeholder="10 digits"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={id("email")} className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input id={id("email")} type="email" name="email" required maxLength={254} autoComplete="email" className={inputCls} />
        </div>
      </div>

      <div>
        <label htmlFor={id("course")} className="block text-sm font-medium text-gray-700 mb-1">Course of interest</label>
        <select id={id("course")} name="courseName" required defaultValue={course || ""} className={inputCls}>
          <option value="" disabled>Select a course</option>
          {courses.map((c) => (
            <option key={c.slug} value={c.name}>{c.name}</option>
          ))}
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      {cfg.message && (
        <div>
          <label htmlFor={id("message")} className="block text-sm font-medium text-gray-700 mb-1">
            Message <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <textarea id={id("message")} name="message" rows={3} maxLength={3000} className={`${inputCls} resize-none`} />
        </div>
      )}

      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button type="submit" disabled={loading} className={btnPrimary}>
        {loading ? "Sending..." : cfg.button}
      </button>

      <p className="text-xs text-gray-500">
        We use these details only to reply to your request. See our{" "}
        <Link to="/privacy" className="underline hover:text-blue-700">Privacy Policy</Link>.
      </p>

      {error && <p role="alert" className="text-red-600 text-sm font-medium">{error}</p>}
    </form>
  );
}
