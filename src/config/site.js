// ---------------------------------------------------------------
// Central place for contact details & links used across the site.
// Replace the placeholder values below with your real details.
// ---------------------------------------------------------------
export const SITE = {
  name: "CDAXX",
  company: "Crbix Solution Pvt. Ltd.",
  tagline: "Build Skills. Unlock Your Potential.",

  // TODO: replace with real details
  phoneDisplay: "+91 987xxxxxxx",
  phoneHref: "", // e.g. "+919876543210"  (leave empty to hide the call link)
  email: "support@cdax.in",

  // WhatsApp number in international format, digits only, e.g. "919876543210".
  // While this is not digits-only, the floating button falls back to the Contact page.
  whatsappNumber: "918624xxxxxx",

  // Add your real profile URLs. Empty ones are not shown.
  social: {
    linkedin: "",
    instagram: "",
    youtube: "",
    facebook: "",
    x: "",
  },

  // App store links. TODO: replace with your real app listing URLs.
  playStoreUrl: "https://play.google.com/store",
  appStoreUrl: "https://apps.apple.com",

  // Google Apps Script web-app that receives enquiries (same one the old form used).
  scriptUrl:
    process.env.REACT_APP_GOOGLE_SCRIPT_URL ||
    "https://script.google.com/macros/s/AKfycbwiUGOyo2OdKzqij335TaJ_X_M2heyaLHw62LzLVedrsm6tyr_mVLLEnCfK-PrAzMKScA/exec",
};

export const whatsappConfigured = () => /^\d{10,15}$/.test(SITE.whatsappNumber);

export const whatsappUrl = (text = "Hi CDAXX, I'd like to know more about your courses.") =>
  whatsappConfigured()
    ? `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`
    : "/contact";

// Which kinds of enquiry the shared form supports.
export const ENQUIRY_TYPES = {
  enquiry: {
    label: "Enquiry",
    title: "Send an enquiry",
    intro: "Tell us what you're looking for and we'll reply with details.",
    button: "Send enquiry",
    message: true,
  },
  expert: {
    label: "Talk to an expert",
    title: "Talk to an expert",
    intro: "Share your details and an advisor will call you back.",
    button: "Request a call",
    message: true,
  },
  demo: {
    label: "Free demo",
    title: "Book a free demo",
    intro: "See how a CDAXX course works before you decide.",
    button: "Book free demo",
    message: false,
  },
  brochure: {
    label: "Brochure request",
    title: "Get the course brochure",
    intro: "Leave your details and we'll send the brochure to you.",
    button: "Request brochure",
    message: false,
  },
  webinar: {
    label: "Webinar registration",
    title: "Register for a free webinar",
    intro: "Join an introductory session. We'll share the next date with you.",
    button: "Register",
    message: false,
  },
  call: {
    label: "Call booking",
    title: "Book a call",
    intro: "Pick a course and we'll call you at a time that suits you.",
    button: "Book a call",
    message: true,
  },
};
