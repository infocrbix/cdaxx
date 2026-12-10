
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactUs() {
  const [sent, setSent] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Google Apps Script URL from .env
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwiUGOyo2OdKzqij335TaJ_X_M2heyaLHw62LzLVedrsm6tyr_mVLLEnCfK-PrAzMKScA/exec";

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      courseName: formData.get("courseName"),
      message: formData.get("message"),
    };

    if (!SCRIPT_URL) {
      setError("Contact form configuration is missing.");
      return;
    }

    setLoading(true);
    setError("");
    setSent(false);

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });

      // no-cors cannot verify Google's response or email delivery.
      form.reset();

      setSent(true);
      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        setSent(false);
      }, 4000);

    } catch (err) {
      console.error("Contact form error:", err);

      setError(
        "Unable to submit your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: false }}
      className="py-16 bg-blue-50 border-t border-gray-200"
    >
      {/* SUCCESS POPUP */}
      <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <AnimatePresence>
          {showPopup && (
            <motion.div
              initial={{ opacity: 0, y: -40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -40 }}
              className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg font-semibold"
            >
              ✓ Message sent successfully!
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">

          {/* TEXT BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Contact Us
            </h2>

            <p className="text-gray-600 leading-relaxed max-w-md">
              Have questions or need support? Our team is always here to help.
            </p>

            <div className="mt-8 text-gray-700 space-y-2">
              <p className="font-semibold">
                Cdax Powered By Crbix Solution Pvt.Ltd
              </p>

              <p>+91 987xxxxxxx</p>
              <p>support@cdax.in</p>
            </div>
          </motion.div>

          {/* FORM BLOCK */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="bg-gray-50 p-6 md:p-8 rounded-2xl shadow-sm border w-full"
          >
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-6"
            >

              {/* NAME */}
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                maxLength={100}
                className="p-3 border rounded-md focus:ring-2 focus:ring-brand-dark outline-none"
              />

              {/* PHONE */}
              <input
                type="tel"
                name="phone"
                placeholder="Phone No"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                title="Enter a valid 10-digit phone number"
                className="p-3 border rounded-md focus:ring-2 focus:ring-brand-dark outline-none"
              />

              {/* EMAIL */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                maxLength={254}
                className="p-3 border rounded-md focus:ring-2 focus:ring-brand-dark outline-none"
              />

              {/* COURSE NAME */}
              <input
                type="text"
                name="courseName"
                placeholder="Course Name"
                required
                maxLength={150}
                className="p-3 border rounded-md focus:ring-2 focus:ring-brand-dark outline-none"
              />

              {/* MESSAGE */}
              <textarea
                name="message"
                rows={4}
                placeholder="Message"
                required
                maxLength={3000}
                className="p-3 border rounded-md focus:ring-2 focus:ring-brand-dark outline-none resize-none"
              />

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="bg-brand-dark text-black px-8 py-3 rounded-lg font-semibold hover:bg-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {/* SUCCESS MESSAGE */}
              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-green-600 font-semibold text-center"
                  >
                    ✓ Sent Successfully!
                  </motion.p>
                )}
              </AnimatePresence>

              {/* ERROR MESSAGE */}
              {error && (
                <p className="text-red-600 font-medium text-center">
                  {error}
                </p>
              )}

            </form>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
}
