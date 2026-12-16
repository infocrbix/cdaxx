import PageHero from "../components/PageHero";
import ReviewCard from "../components/ReviewCard";
import usePageTitle from "../hooks/usePageTitle";
import { reviews } from "../data/reviews";
import { SITE } from "../config/site";
import { btnOutline } from "../components/ui";

export default function Reviews() {
  
  usePageTitle("Reviews");
  return (
    <div className="bg-blue-50 min-h-[60vh]">
      <PageHero
        title="Student reviews"
        subtitle="Reviews and feedback from CDAXX learners, shared with their permission."
        crumbs={[{ label: "Reviews" }]}
      />
      <section className="max-w-6xl mx-auto px-6 py-14">
        {reviews.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-gray-100 max-w-2xl">
            <h2 className="text-xl font-semibold mb-2">Reviews are coming soon</h2>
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
            {reviews.map((t) => <ReviewCard key={t.name + t.course} t={t} />)}
          </div>
        )}
      </section>
    </div>
  );
}
