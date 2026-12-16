import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";
import { trainers } from "../data/trainers";
import { getCourse } from "../data/courses";
import { useEnquiry } from "../context/EnquiryContext";
import { btnPrimary } from "../components/ui";

export default function Trainers() {
  usePageTitle("Trainers");
  const { openEnquiry } = useEnquiry();
  return (
    <div className="bg-blue-50 min-h-[60vh]">
      <PageHero
        title="Our trainers"
        subtitle="Learn from people who work with these skills. See their experience, qualifications and areas of expertise."
        crumbs={[{ label: "Trainers" }]}
      />
      <section className="max-w-6xl mx-auto px-6 py-14">
        {trainers.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-gray-100 max-w-2xl">
            <h2 className="text-xl font-semibold mb-2">Trainer profiles are on the way</h2>
            <p className="text-gray-600 mb-5">
              Want to know who teaches a course right now? Talk to our team or book a free demo.
            </p>
            <button type="button" onClick={() => openEnquiry("expert")} className={btnPrimary}>Talk to an expert</button>
          </div>
        ) : (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trainers.map((t) => (
              <li key={t.name} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
                {t.photo && <img src={t.photo} alt={t.name} className="w-24 h-24 rounded-full object-cover mb-4" loading="lazy" />}
                <h2 className="text-xl font-semibold text-gray-900">{t.name}</h2>
                <p className="text-blue-700 text-sm mb-3">{t.role}</p>
                {t.experience && <p className="text-sm text-gray-700"><span className="font-medium">Experience:</span> {t.experience}</p>}
                {t.qualifications && <p className="text-sm text-gray-700 mt-1"><span className="font-medium">Qualifications:</span> {t.qualifications}</p>}
                {t.expertise?.length > 0 && (
                  <p className="text-sm text-gray-700 mt-1"><span className="font-medium">Expertise:</span> {t.expertise.join(", ")}</p>
                )}
                {t.courses?.length > 0 && (
                  <p className="text-sm text-gray-500 mt-3">
                    Teaches: {t.courses.map((s) => getCourse(s)?.name).filter(Boolean).join(", ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
