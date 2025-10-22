// src/pages/blog/Blog.jsx
import React from "react";
import { Link } from "react-router-dom";
import { parseFrontMatter, formatDate } from "../utils/md";

// Load all blog markdown files as raw text (front‑matter + content)
const modules = import.meta.glob("../../content/blog/*.md", { as: "raw", eager: true });

function usePosts() {
  return React.useMemo(() => {
    const arr = Object.entries(modules || {}).map(([path, raw]) => {
      const { data, content } = parseFrontMatter(raw);
      const slug = (data?.slug || path.split("/").pop()?.replace(".md", "") || "").trim();
      return { ...data, slug, content };
    });
    // newest first (missing dates go last)
    arr.sort((a, b) => (b.date?.getTime?.() || 0) - (a.date?.getTime?.() || 0));
    return arr;
  }, []);
}

// simple emoji by category to add a premium, lively feel
const CAT_EMOJI = {
  Applications: "📝",
  Tests: "🧪",
  IELTS: "🗣️",
  Visas: "🛂",
  Scholarships: "🎓",
  Careers: "🚀",
};

export default function Blog() {
  const all = usePosts();

  // search + category filter
  const [q, setQ] = React.useState("");
  const categories = React.useMemo(() => {
    const set = new Set(all.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [all]);
  const [cat, setCat] = React.useState("All");

  // pick featured: explicit featured=true OR the latest post
  const featured = React.useMemo(() => {
    return all.find((p) => p.featured) || all[0] || null;
  }, [all]);

  // build list in order with featured first (if exists)
  const ordered = React.useMemo(() => {
    if (!featured) return all;
    const rest = all.filter((p) => p.slug !== featured.slug);
    return [featured, ...rest];
  }, [all, featured]);

  // filter by search + category
  const filtered = React.useMemo(() => {
    return ordered.filter((p) => {
      const matchCat = cat === "All" || p.category === cat;
      if (!q) return matchCat;
      const hay =
        `${p.title || ""} ${p.excerpt || ""} ${p.content || ""}`.toLowerCase();
      return matchCat && hay.includes(q.toLowerCase());
    });
  }, [ordered, q, cat]);

  React.useEffect(() => {
    document.title = "Blog • Globatise";
  }, []);

  return (
    <div className="bg-white">
      {/* ===== HERO ===== */}
      <section className="relative py-16 bg-gradient-to-br from-sky-50 via-rose-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900">
            🎓 Expert Study Abroad Guides
          </h1>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
            From IELTS prep to SOP hacks — practical, curated tips to ace your applications.
          </p>

          <div className="mt-6 max-w-md mx-auto">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search guides…"
              className="w-full rounded-lg border border-slate-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
            />
          </div>

          {/* Category pills */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium shadow
                  ${cat === c
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                  }`}
                type="button"
              >
                {CAT_EMOJI[c] || ""} {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          {/* ===== FEATURED ===== */}
          {filtered.length > 0 && (
            <article className="grid md:grid-cols-2 gap-6 items-center mb-10">
              <FeaturedVisual post={filtered[0]} />
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  {filtered[0].category && (
                    <span className="rounded-full bg-sky-50 text-sky-700 px-2 py-0.5">
                      {filtered[0].category}
                    </span>
                  )}
                  {(filtered[0].tags || []).slice(0, 3).map((t) => (
                    <span key={t} className="rounded-full bg-slate-100 px-2 py-0.5">
                      {t}
                    </span>
                  ))}
                  {filtered[0].date && (
                    <span className="ml-auto">
                      {formatDate(filtered[0].date)} • {filtered[0].readTime || 5} min
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-2xl md:text-3xl font-bold text-slate-900">
                  {filtered[0].title}
                </h2>
                <p className="mt-2 text-slate-600">{filtered[0].excerpt}</p>

                <Link
                  to={`/blog/${filtered[0].slug}`}
                  className="inline-block mt-4 rounded-lg bg-sky-600 text-white px-4 py-2 font-medium hover:bg-sky-700"
                >
                  Read now →
                </Link>
              </div>
            </article>
          )}

          {/* ===== GRID ===== */}
          <h3 className="text-2xl font-bold text-slate-900 mb-4">More Guides</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {filtered.slice(1).map((post) => (
              <article
                key={post.slug}
                className="fade-in group bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden"
              >
                <CardVisual post={post} />

                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="bg-sky-100 text-sky-700 px-2 py-0.5 rounded-full">
                      {post.category || "Guide"}
                    </span>
                    {post.date && <span>{formatDate(post.date)}</span>}
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {(CAT_EMOJI[post.category] || "📘") + " "}{post.title}
                  </h4>
                  <p className="mt-1 text-slate-600 text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-block mt-3 text-sky-700 text-sm font-medium hover:underline"
                  >
                    Read more →
                  </Link>
                </div>
              </article>
            ))}

            {filtered.length <= 1 && (
              <div className="col-span-full text-center text-slate-500 py-14">
                {q || cat !== "All"
                  ? "No posts match your search/filter."
                  : "No posts yet. Add .md files under src/content/blog."}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* tiny CSS for fade-in (you can move to index.css) */}
      <style>{`
        .fade-in { opacity: 0; transform: translateY(10px); animation: fadeInUp .6s ease-out forwards; }
        @keyframes fadeInUp { to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

/* ===== visuals with graceful fallbacks ===== */
function FeaturedVisual({ post }) {
  if (post?.cover) {
    return (
      <img
        src={post.cover}
        alt={post.title || "Featured cover"}
        className="w-full h-64 md:h-72 object-cover rounded-2xl shadow"
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-full h-64 md:h-72 rounded-2xl shadow bg-gradient-to-br from-sky-100 via-fuchsia-100 to-emerald-100 flex items-center justify-center">
      <span className="text-slate-600 font-semibold">{post?.category || "Guide"}</span>
    </div>
  );
}

function CardVisual({ post }) {
  if (post?.cover) {
    return (
      <img
        src={post.cover}
        alt={post.title || "Cover"}
        className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-full h-40 bg-gradient-to-br from-slate-100 to-sky-50 flex items-center justify-center">
      <span className="text-slate-600 text-sm font-medium">{post?.category || "Guide"}</span>
    </div>
  );
}
