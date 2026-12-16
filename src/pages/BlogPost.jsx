import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import usePageTitle from "../hooks/usePageTitle";
import { posts } from "../data/blog";
import { btnPrimary } from "../components/ui";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  usePageTitle(post ? post.title : "Article not found");

  if (!post) {
    return (
      <div className="bg-blue-50 px-6 py-24 text-center">
        <h1 className="text-3xl font-bold mb-3">We could not find that article</h1>
        <Link to="/blog" className={btnPrimary}>Back to the blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-blue-50">
      <PageHero
        title={post.title}
        subtitle={`${post.category} \u00b7 ${post.readTime}`}
        crumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]}
      />
      <article className="max-w-3xl mx-auto px-6 py-14 space-y-5 text-gray-700 leading-relaxed text-lg">
        {post.body.map((para, i) => <p key={i}>{para}</p>)}
        <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center gap-4">
          <p className="font-semibold text-gray-900">Not sure which course fits you?</p>
          <Link to="/get-started" className={btnPrimary}>Get Started in the app</Link>
        </div>
      </article>
    </div>
  );
}
