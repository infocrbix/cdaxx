import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import CourseCard, { orAsk } from "../components/CourseCard";
import CtaBand from "../components/CtaBand";
import usePageTitle from "../hooks/usePageTitle";
import { categories, courses, getCourse, packages } from "../data/courses";
import { useEnquiry } from "../context/EnquiryContext";
import { btnOutline, btnPrimary } from "../components/ui";

function Compare() {
  const [picked, setPicked] = useState(courses.slice(0, 3).map((c) => c.slug));
  const toggle = (slug) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : p.length < 3 ? [...p, slug] : p));
  const chosen = picked.map(getCourse).filter(Boolean);

  const rows = [
    ["Category", (c) => c.category],
    ["Level", (c) => c.level],
    ["Duration", (c) => orAsk(c.duration)],
    ["Format", (c) => c.format],
    ["Fees", (c) => orAsk(c.fee)],
    ["Tools", (c) => c.tools.join(", ")],
    ["Key topics", (c) => c.modules.slice(0, 4).map((m) => m.title).join(", ")],
    ["Best for", (c) => c.whoFor],
  ];

  return (
    <section id="compare" className="px-6 py-16 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">Compare courses</h2>
        <p className="text-gray-600 mb-6">Choose up to three courses to compare side by side.</p>

        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Choose courses to compare">
          {courses.map((c) => {
            const on = picked.includes(c.slug);
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(c.slug)}
                className={`rounded-full px-4 py-2 text-sm font-medium border transition ${
                  on ? "bg-blue-600 border-blue-600 text-white" : "border-gray-300 text-gray-700 hover:bg-blue-50"
                }`}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {chosen.length === 0 ? (
          <p className="text-gray-600">Select a course above to start comparing.</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-gray-200">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-blue-50">
                <tr>
                  <th scope="col" className="p-4 w-32"><span className="sr-only">Detail</span></th>
                  {chosen.map((c) => (
                    <th key={c.slug} scope="col" className="p-4 font-semibold text-gray-900 align-top">
                      <Link to={`/courses/${c.slug}`} className="text-blue-700 hover:underline">{c.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map(([label, fn]) => (
                  <tr key={label}>
                    <th scope="row" className="p-4 font-medium text-gray-500 align-top">{label}</th>
                    {chosen.map((c) => (
                      <td key={c.slug} className="p-4 text-gray-800 align-top">{fn(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default function Courses() {
  usePageTitle("Courses");
  const [cat, setCat] = useState("All");
  const { openEnquiry } = useEnquiry();
  const list = cat === "All" ? courses : courses.filter((c) => c.category === cat);

  return (
    <div className="bg-blue-50">
      <PageHero
        title="Courses"
        subtitle="Pick a course, see exactly what you will learn and enquire when you are ready."
        crumbs={[{ label: "Courses" }]}
      >
        <a href="#compare" className={btnOutline}>Compare courses</a>
        <button type="button" onClick={() => openEnquiry("brochure")} className={btnPrimary}>Get the brochure</button>
      </PageHero>

      <section className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter courses by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium border transition ${
                cat === c ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-300 text-gray-700 hover:bg-blue-100"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </section>

      {packages.length > 0 && (
        <section id="packages" className="max-w-6xl mx-auto px-6 pb-16">
          <h2 className="text-2xl md:text-3xl font-bold font-heading mb-2">Combo packages</h2>
          <p className="text-gray-600 mb-8">Learn more than one skill and see exactly what each package includes.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {packages.map((p) => (
              <article key={p.name} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm flex flex-col">
                <h3 className="text-xl font-semibold text-gray-900">{p.name}</h3>
                <p className="text-sm text-blue-700 mt-1">
                  {p.courses.map((s) => getCourse(s)?.name).filter(Boolean).join(" + ")}
                </p>
                <ul className="mt-4 mb-5 space-y-2 text-gray-700 text-sm list-disc pl-5">
                  {p.includes.map((i) => <li key={i}>{i}</li>)}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-4">
                  <p className="text-sm text-gray-500">Price: <span className="font-semibold text-gray-900">{orAsk(p.price)}</span></p>
                  <button type="button" onClick={() => openEnquiry("enquiry", getCourse(p.courses[0])?.name)} className={`${btnPrimary} !py-2.5 !px-5 !text-sm`}>
                    Enquire about this package
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <Compare />
      <CtaBand />
    </div>
  );
}
