import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import { ENQUIRY_TYPES } from "../config/site";

const EnquiryContext = createContext({ openEnquiry: () => {} });
export const useEnquiry = () => useContext(EnquiryContext);

// Wrap the app once; any button can then call openEnquiry("demo", "Java Programming").
export function EnquiryProvider({ children }) {
  const [state, setState] = useState(null); // { type, course }

  const openEnquiry = useCallback((type = "enquiry", course = "") => setState({ type, course }), []);
  const close = useCallback(() => setState(null), []);

  useEffect(() => {
    if (!state) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [state, close]);

  const cfg = state ? ENQUIRY_TYPES[state.type] || ENQUIRY_TYPES.enquiry : null;

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      <AnimatePresence>
        {state && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-title"
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.2 }}
            >
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute top-4 right-4 p-1 rounded-full text-gray-500 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 id="enquiry-title" className="text-2xl font-bold text-gray-900 pr-8">{cfg.title}</h2>
              <p className="text-gray-600 mt-1 mb-5">{cfg.intro}</p>
              <EnquiryForm type={state.type} course={state.course} onDone={close} idPrefix="modal" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </EnquiryContext.Provider>
  );
}
