import { FileDown, Smartphone, Video } from "lucide-react";
import { Link } from "react-router-dom";
import { useEnquiry } from "../context/EnquiryContext";

const items = [
  { type: "app", icon: Smartphone, title: "Start in the app", text: "Download CDAXX and begin your first lesson.", action: "Get Started" },
  { type: "webinar", icon: Video, title: "Join a free webinar", text: "An introductory session for new learners.", action: "Register" },
  { type: "brochure", icon: FileDown, title: "Get the brochure", text: "Syllabus, benefits and course details.", action: "Request brochure" },
];

const actionCls =
  "self-start rounded-full bg-white text-blue-700 px-6 py-2.5 font-semibold hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600";

function ActionEl({ type, openEnquiry, children }) {
  if (type === "app") return <Link to="/get-started" className={actionCls}>{children}</Link>;
  return <button type="button" onClick={() => openEnquiry(type)} className={actionCls}>{children}</button>;
}

export default function CtaBand() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="bg-blue-600 px-6 py-16 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold font-heading text-center">Not sure where to start?</h2>
        <p className="text-blue-100 text-center mt-3 mb-10 max-w-2xl mx-auto">
          Try a free session, read the brochure or talk to an advisor. We'll help you pick the right course.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(({ type, icon: Icon, title, text, action }) => (
            <div key={type} className="rounded-2xl bg-white/10 p-6 flex flex-col">
              <Icon className="w-8 h-8 mb-4" aria-hidden="true" />
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="text-blue-100 text-sm mt-1 mb-5 flex-1">{text}</p>
              <ActionEl type={type} openEnquiry={openEnquiry}
                className="self-start rounded-full bg-white text-blue-700 px-6 py-2.5 font-semibold hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-600"
              >
                {action}
              </ActionEl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
