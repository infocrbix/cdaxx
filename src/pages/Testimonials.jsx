import PageHero from "../components/PageHero";
import TestimonialCard from "../components/TestimonialCard";
import usePageTitle from "../hooks/usePageTitle";
import { testimonials } from "../data/testimonials";
import { SITE } from "../config/site";
import { btnOutline } from "../components/ui";

export default function Testimonials() {
  usePageTitle("Testimonials");
  return (
    <div className="bg-blue-50 min-h-[60vh]">
      <PageHero
        title="Student stories"
        subtitle="Feedback and success stories from CDAXX learners, shared with their permission."
        crumbs={[{ label: "Testimonials" }]}
      />
      <section className="max-w-6xl mx-auto px-6 py-14">
        {testimonials.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-gray-100 max-w-2xl">
            <h2 className="text-xl font-semibold mb-2">Student stories are coming soon</h2>
            <p className="text-gray-600 mb-5">
              Studied with CDAXX? We would love to hear how it went. Send us your feedback or a short video.
            </p>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent("My CDAXX experience")}`}
              className={btnOutline}
            >
              Share your feedback
            </a>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => <TestimonialCard key={t.name + t.course} t={t} />)}
          </div>
        )}
      </section>
    </div>
  );
}
