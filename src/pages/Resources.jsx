// src/pages/Resources.jsx
import React from "react";
import { Link } from "react-router-dom";
import { parseFrontMatter, formatDate } from "../utils/md";

// Load all resource markdown files as raw text
const modules = import.meta.glob("../content/resources/*.md", { as: "raw", eager: true });

function useResources() {
  return React.useMemo(() => {
    const arr = Object.entries(modules || {}).map(([path, raw]) => {
      const { data, content } = parseFrontMatter(raw);
      const slug = data.slug || path.split("/").pop().replace(".md", "");
      return { ...data, slug, content };
    });
    // newest first
    arr.sort((a, b) => (b.date?.getTime?.() || 0) - (a.date?.getTime?.() || 0));
    return arr;
  }, []);
}

export default function Resources() {
  const posts = useResources();
  const [q, setQ] = React.useState("");

  const filtered = posts.filter((p) => {
    if (!q) return true;
    const hay = (p.title + " " + p.excerpt + " " + p.content).toLowerCase();
    return hay.includes(q.toLowerCase());
  });

  return (
    <section className="py-10 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <header className="text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Resources & Guides</h1>
          <p className="mt-2 text-slate-600">Admissions, IELTS, visas, scholarships — practical checklists and templates.</p>
        </header>

        <div className="mt-8 max-w-xl mx-auto">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search guides…"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
          />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {filtered.map((p) => (
            <article key={p.slug} className="rounded-2xl overflow-hidden border bg-white shadow-sm hover:shadow transition">
              {p.cover && (
                <img src={p.cover} alt={p.title} className="w-full h-40 object-cover" loading="lazy" />
              )}
              <div className="p-4">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  {p.category && <span className="rounded-full bg-sky-50 text-sky-700 px-2 py-0.5">{p.category}</span>}
                  {p.date && <span className="ml-auto">{formatDate(p.date)}</span>}
                </div>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-1 text-slate-600 text-sm line-clamp-3">{p.excerpt}</p>
                <Link to={`/resources/${p.slug}`} className="inline-block mt-3 text-sky-700 font-medium hover:underline">
                  Read guide →
                </Link>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-full text-center text-slate-500 py-14">
              No resources yet. Add .md files under <code>src/content/resources</code>.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
