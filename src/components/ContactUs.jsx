import { Link } from "react-router-dom";
import { CalendarClock, Mail, MessageCircle, Phone } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import { SITE, whatsappConfigured, whatsappUrl } from "../config/site";
import { useEnquiry } from "../context/EnquiryContext";
import { btnOutline, btnWhatsApp } from "./ui";

// Contact block used on the Home page and the Contact page.
export default function ContactUs() {
  const { openEnquiry } = useEnquiry();
  return (
    <section id="contact" className="py-16 bg-blue-50 border-t border-gray-200">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">Contact us</h2>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Questions about a course, fees or which one to pick? Send an enquiry, message us on WhatsApp or book a call.
            </p>

            <div className="mt-8 text-gray-700 space-y-3">
              <p className="font-semibold">{SITE.name} powered by {SITE.company}</p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-600" aria-hidden="true" />
                {SITE.phoneHref ? <a href={`tel:${SITE.phoneHref}`} className="hover:underline">{SITE.phoneDisplay}</a> : SITE.phoneDisplay}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="hover:underline">{SITE.email}</a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {whatsappConfigured() ? (
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={btnWhatsApp}>
                  <MessageCircle className="w-5 h-5" aria-hidden="true" /> WhatsApp us
                </a>
              ) : null}
              
            </div>
            <p className="mt-6 text-sm text-gray-600">
              Looking for answers first? Read the <Link to="/faqs" className="underline text-blue-700">FAQs</Link>.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border w-full">
            <h3 className="text-xl font-semibold mb-4">Send an enquiry</h3>
            <EnquiryForm type="enquiry" idPrefix="contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
