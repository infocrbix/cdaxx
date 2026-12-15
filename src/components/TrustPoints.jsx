import { BookOpen, Layers, Award, TrendingUp } from "lucide-react";

// Add only verified partners / credentials here. Empty lists are hidden.
const partners = []; // e.g. [{ name: "Partner", logo: importedImage }]
const credentials = []; // e.g. ["ISO 9001 certified"]

const points = [
  { icon: BookOpen, title: "Structured courses", text: "Clear paths from beginner to advanced." },
  { icon: Layers, title: "Hands-on projects", text: "Build real work while you learn." },
  { icon: Award, title: "Certificate", text: "Awarded on course completion." },
  { icon: TrendingUp, title: "Progress and streaks", text: "Track your learning and stay consistent." },
];

export default function TrustPoints() {
  return (
    <section className="bg-white py-12 px-6" aria-label="Why learn with CDAXX">
      <div className="max-w-6xl mx-auto">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        {credentials.length > 0 && (
          <p className="mt-8 text-center text-sm text-gray-600">{credentials.join("  |  ")}</p>
        )}
        {partners.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-8">
            {partners.map((p) => (
              <img key={p.name} src={p.logo} alt={p.name} className="h-8 w-auto" loading="lazy" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
