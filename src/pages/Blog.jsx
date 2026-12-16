import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";
import { posts } from "../data/blog";

export default function Blog() {
  usePageTitle("Blog");
  return (
    <div className="bg-blue-50 min-h-[60vh]">
      <PageHero
        title="Blog"
        subtitle="Practical tips on learning to code, choosing a course and building a career in tech."
        crumbs={[{ label: "Blog" }]}
      />
      <section className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-6">
        {posts.map((p) => (
          <article key={p.slug} className="rounded-2xl bg-white p-6 border border-gray-100 shadow-sm flex flex-col">
            <p className="text-sm text-blue-700 mb-2">{p.category} &middot; {p.readTime}</p>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              <Link to={`/blog/${p.slug}`} className="hover:text-blue-700">{p.title}</Link>
            </h2>
            <p className="text-gray-600 mb-4 flex-1">{p.excerpt}</p>
            <Link to={`/blog/${p.slug}`} className="font-semibold text-blue-700 hover:underline">Read article</Link>
          </article>
        ))}
      </section>
    </div>
  );
}
