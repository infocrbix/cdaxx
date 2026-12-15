import { Link, useParams } from "react-router-dom";
import { CheckCircle2, FileDown, Smartphone } from "lucide-react";
import PageHero from "../components/PageHero";
import Accordion from "../components/Accordion";
import EnquiryForm from "../components/EnquiryForm";
import CourseCard, { orAsk } from "../components/CourseCard";
import usePageTitle from "../hooks/usePageTitle";
import { courses, getCourse } from "../data/courses";
import { trainers } from "../data/trainers";
import { useEnquiry } from "../context/EnquiryContext";
import { btnLight, btnOutline, btnPrimary } from "../components/ui";
import previewVideo from "../assets/screenVideo/Welcome.mp4";

export default function CourseDetail() {
  const { slug } = useParams();
  const course = getCourse(slug);
  const { openEnquiry } = useEnquiry();
  usePageTitle(course ? course.name : "Course not found");

  if (!course) {
    return (
      <div className="bg-blue-50 px-6 py-24 text-center">
        <h1 className="text-3xl font-bold mb-3">We could not find that course</h1>
        <p className="text-gray-600 mb-6">It may have moved. Browse all courses instead.</p>
        <Link to="/courses" className={btnPrimary}>View all courses</Link>
      </div>
    );
  }

  const courseTrainers = trainers.filter((t) => (t.courses || []).includes(course.slug));
  const related = courses.filter((c) => c.slug !== course.slug && c.category === course.category).concat(
    courses.filter((c) => c.slug !== course.slug && c.category !== course.category)
  ).slice(0, 3);

  const facts = [
    ["Level", course.level],
    ["Duration", orAsk(course.duration)],
    ["Format", course.format],
    ["Fees", orAsk(course.fee)],
  ];

  return (
    <div className="bg-blue-50">
      <PageHero
        title={course.name}
        subtitle={course.tagline}
        crumbs={[{ label: "Courses", to: "/courses" }, { label: course.name }]}
      >
        <button type="button" onClick={() => openEnquiry("enquiry", course.name)} className={btnPrimary}>Enquire now</button>
        <Link to="/get-started" className={btnLight}>
          <Smartphone className="w-5 h-5" aria-hidden="true" /> Start in the app
        </Link>
        <button type="button" onClick={() => openEnquiry("brochure", course.name)} className={btnOutline}>
          <FileDown className="w-5 h-5" aria-hidden="true" /> Get brochure
        </button>
      </PageHero>

      <div className="max-w-6xl mx-auto px-6 py-14 grid lg:grid-cols-3 gap-10">
        {/* MAIN */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold font-heading mb-4">What you will learn</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {course.learn.map((l) => (
                <li key={l} className="flex gap-3 rounded-xl bg-white p-4 border border-gray-100 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                  {l}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading mb-4">Syllabus</h2>
            <Accordion
              items={course.modules.map((m, i) => ({
                q: `Module ${i + 1}: ${m.title}`,
                a: (
                  <ul className="list-disc pl-5 space-y-1">
                    {m.topics.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                ),
              }))}
            />
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading mb-4">Course benefits</h2>
            <ul className="space-y-3 text-gray-700">
              {[
                "Structured lessons with a clear path from basics to advanced topics",
                "Hands-on projects, including a final project",
                "Progress tracking and daily streaks in the CDAXX app",
                "Certificate on completion",
              ].map((b) => (
                <li key={b} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-gray-600"><span className="font-semibold text-gray-900">Who it is for:</span> {course.whoFor}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading mb-4">Preview</h2>
            <video
              src={course.previewVideo || previewVideo}
              controls
              preload="metadata"
              className="w-full rounded-2xl bg-black max-h-[28rem]"
            >
              <track kind="captions" />
            </video>
            <p className="text-sm text-gray-500 mt-2">
              {course.previewVideo ? "A short preview of this course." : "A walkthrough of the CDAXX learning experience."}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-heading mb-4">Your trainer</h2>
            {courseTrainers.length > 0 ? (
              <ul className="grid sm:grid-cols-2 gap-4">
                {courseTrainers.map((t) => (
                  <li key={t.name} className="rounded-xl bg-white p-4 border border-gray-100">
                    <p className="font-semibold text-gray-900">{t.name}</p>
                    <p className="text-sm text-blue-700">{t.role}</p>
                    {t.experience && <p className="text-sm text-gray-600 mt-2">{t.experience}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-xl bg-white p-5 border border-gray-100 text-gray-700">
                Want to know who will teach you? Ask our team about the trainer for this course.
                <div className="mt-4">
                  <button type="button" onClick={() => openEnquiry("enquiry", course.name)} className={`${btnPrimary} !py-2.5 !px-5 !text-sm`}>
                    Ask our team
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* SIDEBAR */}
        <aside className="lg:sticky lg:top-28 self-start space-y-6">
          <div className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Course details</h2>
            <dl className="space-y-3 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4">
                  <dt className="text-gray-500">{k}</dt>
                  <dd className="font-medium text-gray-900 text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl bg-blue-600 p-6 text-white">
            <h2 className="text-lg font-semibold mb-1">Learn in the CDAXX app</h2>
            <p className="text-blue-100 text-sm mb-4">This course is taught in our mobile app. Download it to start.</p>
            <Link to="/get-started" className="inline-flex rounded-full bg-white text-blue-700 px-5 py-2.5 font-semibold hover:bg-blue-50">Get Started</Link>
          </div>
          <div id="enquire" className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Enquire about this course</h2>
            <EnquiryForm type="enquiry" course={course.name} idPrefix="course" />
          </div>
        </aside>
      </div>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold font-heading mb-6">Other courses you may like</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((c) => <CourseCard key={c.slug} course={c} />)}
        </div>
      </section>
    </div>
  );
}
