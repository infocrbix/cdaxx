import { Link } from "react-router-dom";

// Standard page header used on every inner page.
export default function PageHero({ title, subtitle, crumbs = [], children }) {
  return (
    <section className="bg-[#b5d5ff] px-6 py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="text-sm text-gray-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                {" / "}
                {c.to ? <Link to={c.to} className="hover:underline">{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 font-heading max-w-3xl">{title}</h1>
        {subtitle && <p className="mt-4 text-gray-700 text-base md:text-lg max-w-2xl">{subtitle}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
