import { Link } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";
import { btnOutline, btnPrimary } from "../components/ui";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <div className="bg-blue-50 px-6 py-24 text-center">
      <h1 className="text-3xl font-bold mb-3">We could not find that page</h1>
      <p className="text-gray-600 mb-6">The link may be old or mistyped.</p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link to="/" className={btnPrimary}>Go to the homepage</Link>
        <Link to="/courses" className={btnOutline}>View courses</Link>
      </div>
    </div>
  );
}
