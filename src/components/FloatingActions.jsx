import { MessageCircle } from "lucide-react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import chatbot from "../assets/chatbot/chat.gif";
import { whatsappUrl, whatsappConfigured } from "../config/site";

// Floating WhatsApp button (all pages) stacked under the existing AI chat helper.
export default function FloatingActions() {
  const { pathname } = useLocation();
  const url = whatsappUrl();
  const external = whatsappConfigured();

  const whatsapp = (
    <>
      <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-gray-900 text-white text-xs px-3 py-1 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition pointer-events-none">
        Chat on WhatsApp
      </span>
      <MessageCircle className="w-7 h-7" aria-hidden="true" />
    </>
  );
  const whatsappCls =
    "group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-110 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600";

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {pathname !== "/ask-anything" && (
        <Link to="/ask-anything" aria-label="Ask our AI assistant" className="group relative hover:scale-110 transition-transform">
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-blue-300 text-black text-xs px-3 py-1 opacity-0 group-hover:opacity-100 transition pointer-events-none">
            Ask anything
          </span>
          <img src={chatbot} alt="" className="h-16 w-16 md:h-20 md:w-20 rounded-full" />
        </Link>
      )}
      {external ? (
        <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={whatsappCls}>
          {whatsapp}
        </a>
      ) : (
        <Link to="/contact" aria-label="Contact us" className={whatsappCls}>
          {whatsapp}
        </Link>
      )}
    </div>
  );
}
