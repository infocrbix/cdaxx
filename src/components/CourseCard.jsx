import { Link } from "react-router-dom";
import { useEnquiry } from "../context/EnquiryContext";
import { btnOutline, btnPrimary } from "./ui";

export const orAsk = (v) => v || "Contact us";

export default function CourseCard({ course }) {
  const { openEnquiry } = useEnquiry();
  return (
    <article className="flex flex-col rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
      <div className="flex items-center gap-4 mb-4">
        <img src={course.logo} alt="" className="w-16 h-16 object-contain" loading="lazy" />
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{course.name}</h3>
          <p className="text-sm text-blue-700">{course.category}</p>
        </div>
      </div>
      <p className="text-gray-600 mb-4">{course.tagline}</p>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm mb-6">
        <div><dt className="text-gray-500">Level</dt><dd className="font-medium text-gray-900">{course.level.split(" (")[0]}</dd></div>
        <div><dt className="text-gray-500">Duration</dt><dd className="font-medium text-gray-900">{orAsk(course.duration)}</dd></div>
        <div><dt className="text-gray-500">Format</dt><dd className="font-medium text-gray-900">App-based</dd></div>
        <div><dt className="text-gray-500">Fees</dt><dd className="font-medium text-gray-900">{orAsk(course.fee)}</dd></div>
      </dl>

      <div className="mt-auto flex flex-wrap gap-3">
        <Link to={`/courses/${course.slug}`} className={`${btnPrimary} !py-2.5 !px-5 !text-sm`}>View details</Link>
        <button type="button" onClick={() => openEnquiry("enquiry", course.name)} className={`${btnOutline} !py-2.5 !px-5 !text-sm`}>
          Enquire
        </button>
      </div>
    </article>
  );
}
