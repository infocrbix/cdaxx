import { Link } from "react-router-dom";
import { Layers, Target, TrendingUp, Users } from "lucide-react";
import PageHero from "../components/PageHero";
import CtaBand from "../components/CtaBand";
import usePageTitle from "../hooks/usePageTitle";
import { SITE } from "../config/site";
import { btnOutline, btnPrimary } from "../components/ui";
import { useEnquiry } from "../context/EnquiryContext";

const approach = [
  { icon: Layers, title: "Structured courses", text: "Each course follows a clear syllabus, from the basics to advanced topics." },
  { icon: Target, title: "Practical projects", text: "You build something real as you learn, so skills stay with you." },
  { icon: TrendingUp, title: "Progress and streaks", text: "Track your progress and build a daily learning habit in the CDAXX app." },
  { icon: Users, title: "Guidance when you need it", text: "Talk to an advisor, join a demo or ask the AI assistant when you are stuck." },
];

export default function About() {
  usePageTitle("About Us");
  const { openEnquiry } = useEnquiry();
  return (
    <div className="bg-blue-50">
      <PageHero
        title="About CDAXX"
        subtitle="CDAXX helps learners build practical, job-relevant skills through structured courses and steady daily practice."
        crumbs={[{ label: "About" }]}
      />

      <section className="max-w-4xl mx-auto px-6 py-16 space-y-6 text-gray-700 leading-relaxed">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">Who we are</h2>
        <p>
          CDAXX is a learning platform powered by {SITE.company} We teach in-demand IT skills such as programming,
          app and web development, data and design, with lessons you can follow in the CDAXX app.
        </p>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading pt-6">Our mission</h2>
        <p>
          To make good technical education clear and easy to follow, so more people can learn a skill, build
          confidence and take the next step in their careers.
        </p>
      </section>

      <section className="bg-white px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading mb-10">How we help you learn</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {approach.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-gray-100 bg-blue-50 p-6">
                <Icon className="w-7 h-7 text-blue-600 mb-3" aria-hidden="true" />
                <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading mb-4">Our team</h2>
        <p className="text-gray-700 mb-6">
          Our courses are taught by trainers with hands-on experience. See who they are and what they teach.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => openEnquiry("expert")} className={btnOutline}>Talk to an expert</button>
        </div>
      </section>
    </div>
  );
}
