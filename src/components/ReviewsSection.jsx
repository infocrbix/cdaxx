import { Link } from "react-router-dom";
import { reviews } from "../data/reviews";
import ReviewCard from "./ReviewCard";
import { btnOutline } from "./ui";

// Home page block. Hidden until real reviews are added in data/reviews.js.
export default function ReviewsSection() {
  if (reviews.length === 0) return null;
  return (
    <section className="py-20 bg-blue-50 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-heading">Student reviews</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((t) => (
            <ReviewCard key={t.name + t.course} t={t} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/reviews" className={btnOutline}>Read more stories</Link>
        </div>
      </div>
    </section>
  );
}
