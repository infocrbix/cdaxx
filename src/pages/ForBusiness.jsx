
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SCRIPT_URL ="";

const locations = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Other",
];

const companySizes = [
  "1-10 Employees",
  "11-50 Employees",
  "51-200 Employees",
  "201-500 Employees",
  "501-1000 Employees",
  "1000+ Employees",
];

const trainingSizes = [
  "1-10 People",
  "11-50 People",
  "51-100 People",
  "101-500 People",
  "501-1000 People",
  "1000+ People",
];

const jobTitles = [
  "HR",
  "Business Owner",
  "CEO / Founder",
  "IT Manager",
  "Learning & Development",
  "Other",
];

const jobLevels = [
  "Entry Level",
  "Mid Level",
  "Senior Level",
  "Manager",
  "Director",
  "Executive",
];

export default function ForBusiness() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus({ type: "", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());

    // Prevent invalid phone numbers
    const phone = data.phone.replace(/\D/g, "");

    if (phone.length < 7 || phone.length > 15) {
      setStatus({
        type: "error",
        message: "Please enter a valid phone number.",
      });
      setLoading(false);
      return;
    }

    if (!SCRIPT_URL.startsWith("https://script.google.com/")) {
      setStatus({
        type: "error",
        message: "Please configure your Google Apps Script URL first.",
      });
      setLoading(false);
      return;
    }

    try {
      const params = new URLSearchParams();

      Object.entries(data).forEach(([key, value]) => {
        params.append(key, value);
      });

      // Google Apps Script submission
      // no-cors prevents browser CORS preflight issues.
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: params,
      });

      setStatus({
        type: "success",
        message:
          "Your enquiry has been submitted. Thank you! Our team will contact you soon.",
      });

      form.reset();

    } catch (error) {
      console.error("Form submission error:", error);

      setStatus({
        type: "error",
        message:
          "Unable to submit your enquiry. Please check your internet connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full min-w-0 border border-gray-200 bg-white p-3.5 rounded-xl outline-none text-gray-700 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition duration-200";

  const selectClass =
    "w-full min-w-0 border border-gray-200 bg-white p-3.5 rounded-xl outline-none text-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition duration-200";

  return (
    <section className="w-full bg-blue-50 px-4 sm:px-6 lg:px-16 py-16 md:py-20">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-16">

        {/* LEFT CONTENT */}
        <motion.div
          className="w-full lg:w-1/2"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold text-sm mb-5">
            FOR BUSINESS
          </span>

          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Get Your
            <span className="text-blue-600"> Demo</span>
          </motion.h1>

          <motion.p
            className="text-gray-600 text-base md:text-lg mb-9 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Tell us your needs and we'll start on a custom learning
            plan to drive real business results.
          </motion.p>

          {/* FEATURES */}
          <div className="flex flex-col gap-5 text-gray-700 mb-12">
            {[
              "Train your entire workforce with 30,000+ courses",
              "Prepare teams for industry-recognized certifications",
              "Hands-on real-world labs & projects",
              "Track skill gaps and learning progress",
              "Integrate with your existing LMS",
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="w-6 h-6 shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">
                  ✓
                </span>

                <span className="leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>

          {/* TRUSTED BY */}
          <motion.div
            className="bg-white rounded-2xl border border-blue-100 shadow-md p-7 md:p-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-center text-gray-500 text-sm mb-7">
              Trusted by learners at top companies
            </p>

            <div className="flex flex-wrap justify-center items-center gap-7 md:gap-10">
              {[
                "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/1200px-Google_2015_logo.svg.png",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/500px-Microsoft_logo.svg.png",
                "https://logos-world.net/wp-content/uploads/2020/04/Amazon-Logo.png",
                "https://pngimg.com/d/meta_PNG5.png",
              ].map((logo, i) => (
                <motion.img
                  key={i}
                  src={logo}
                  alt="Company logo"
                  className="h-7 md:h-8 max-w-[90px] object-contain"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.08 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          className="w-full lg:w-1/2 bg-white shadow-xl shadow-blue-900/5 p-6 sm:p-8 md:p-10 rounded-3xl border border-blue-100"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="mb-7">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Request a Demo
            </h2>

            <p className="text-gray-500 mt-2 text-sm">
              Fill in your details and our team will get in touch.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {/* FIRST NAME */}
            <input
              type="text"
              name="firstName"
              className={inputClass}
              placeholder="First Name *"
              autoComplete="given-name"
              required
            />

            {/* LAST NAME */}
            <input
              type="text"
              name="lastName"
              className={inputClass}
              placeholder="Last Name *"
              autoComplete="family-name"
              required
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              className={`${inputClass} sm:col-span-2`}
              placeholder="Work Email *"
              autoComplete="email"
              required
            />

            {/* PHONE */}
            <input
              type="tel"
              name="phone"
              className={`${inputClass} sm:col-span-2`}
              placeholder="Phone Number *"
              autoComplete="tel"
              required
            />

            {/* LOCATION */}
            <select
              name="location"
              className={`${selectClass} sm:col-span-2`}
              defaultValue=""
              required
            >
              <option value="" disabled>
                Where are you located? *
              </option>

              {locations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* COMPANY NAME */}
            <input
              type="text"
              name="companyName"
              className={`${inputClass} sm:col-span-2`}
              placeholder="Company Name *"
              autoComplete="organization"
              required
            />

            {/* COMPANY SIZE */}
            <select
              name="companySize"
              className={selectClass}
              defaultValue=""
              required
            >
              <option value="" disabled>
                Company Size *
              </option>

              {companySizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* PEOPLE TO TRAIN */}
            <select
              name="peopleToTrain"
              className={selectClass}
              defaultValue=""
              required
            >
              <option value="" disabled>
                People to Train *
              </option>

              {trainingSizes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* JOB TITLE */}
            <select
              name="jobTitle"
              className={selectClass}
              defaultValue=""
              required
            >
              <option value="" disabled>
                Job Title *
              </option>

              {jobTitles.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* JOB LEVEL */}
            <select
              name="jobLevel"
              className={selectClass}
              defaultValue=""
              required
            >
              <option value="" disabled>
                Job Level *
              </option>

              {jobLevels.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* TRAINING NEEDS */}
            <textarea
              name="trainingNeeds"
              className={`${inputClass} sm:col-span-2 resize-none`}
              rows={4}
              placeholder="What are your training needs?"
            />

            {/* STATUS MESSAGE */}
            {status.message && (
              <div
                role="status"
                aria-live="polite"
                className={`sm:col-span-2 p-4 rounded-xl text-sm font-medium ${
                  status.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {status.message}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.02 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              className="sm:col-span-2 w-full bg-blue-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Submit Form"}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
