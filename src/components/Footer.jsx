import { Link } from "react-router-dom";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { courses } from "../data/courses";
import { SITE, whatsappConfigured, whatsappUrl } from "../config/site";
import { useEnquiry } from "../context/EnquiryContext";

const socialLabels = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  youtube: "YouTube",
  facebook: "Facebook",
  x: "X",
};

const linkCls = "hover:text-white focus:outline-none focus-visible:underline";

export default function Footer() {
  const { openEnquiry } = useEnquiry();
  const socials = Object.entries(SITE.social).filter(([, url]) => url);

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* BRAND + CONTACT */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-3">{SITE.name}</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Learn skills for your present and future. Build consistency and grow with CDaX.
            </p>
            <ul className="mt-5 space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-500" aria-hidden="true" />
                {SITE.phoneHref ? (
                  <a href={`tel:${SITE.phoneHref}`} className={linkCls}>{SITE.phoneDisplay}</a>
                ) : (
                  <span>{SITE.phoneDisplay}</span>
                )}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-500" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-gray-500" aria-hidden="true" />
                {whatsappConfigured() ? (
                  <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={linkCls}>Chat on WhatsApp</a>
                ) : (
                  <Link to="/contact" className={linkCls}>WhatsApp and enquiries</Link>
                )}
              </li>
            </ul>
            {socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-4 text-sm">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className={linkCls}>{socialLabels[key]}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* COURSES */}
          <div>
            <h3 className="text-white font-semibold mb-4">Courses</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              {courses.map((c) => (
                <li key={c.slug}><Link to={`/courses/${c.slug}`} className={linkCls}>{c.name}</Link></li>
              ))}
              <li><Link to="/courses" className={`${linkCls} text-gray-300 underline`}>All courses</Link></li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/about" className={linkCls}>About Us</Link></li>
              <li><Link to="/trainers" className={linkCls}>Trainers</Link></li>
              <li><Link to="/reviews" className={linkCls}>Reviews</Link></li>
              <li><Link to="/blog" className={linkCls}>Blog</Link></li>
              <li><Link to="/faqs" className={linkCls}>FAQs</Link></li>
              <li><Link to="/contact" className={linkCls}>Contact</Link></li>
            </ul>
          </div>

          {/* POLICIES + CTA */}
          <div>
            <h3 className="text-white font-semibold mb-4">Policies</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/privacy" className={linkCls}>Privacy Policy</Link></li>
              <li><Link to="/terms" className={linkCls}>Terms and Conditions</Link></li>
              <li><Link to="/terms#payments" className={linkCls}>Payment Policy</Link></li>
              <li><Link to="/terms#refunds" className={linkCls}>Refund Policy</Link></li>
            </ul>
            <div className="mt-5 flex flex-col gap-2 items-start text-sm">
              <Link to="/get-started" className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-semibold">
                Get Started
              </Link>
              <button type="button" onClick={() => openEnquiry("brochure")} className="rounded-full border border-gray-600 hover:border-gray-400 text-gray-200 px-4 py-2 font-semibold">
                Get the brochure
              </button>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gray-700 my-8" />

        <div className="text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {SITE.name}, powered by {SITE.company} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
