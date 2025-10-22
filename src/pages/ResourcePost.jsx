// src/pages/ResourcePost.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { parseFrontMatter, formatDate } from "../utils/md";

// Load resource markdown
const modules = import.meta.glob("../content/resources/*.md", { as: "raw", eager: true });

export default function ResourcePost() {
  const { slug } = useParams();

  const post = React.useMemo(() => {
    for (const [path, raw] of Object.entries(modules || {})) {
      const { data, content } = parseFrontMatter(raw);
      const s = data.slug || path.split("/").pop().replace(".md", "");
      if (s === slug) return { ...data, slug: s, content };
    }
    return null;
  }, [slug]);

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold">Guide not found</h1>
        <p className="mt-2 text-slate-600">Please check the URL or go back to resources.</p>
        <Link to="/resources" className="text-sky-700 hover:underline mt-4 inline-block">← Back to Resources</Link>
      </section>
    );
  }

  return (
    <article className="py-10">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/resources" className="text-sky-700 hover:underline text-sm">← Back to Resources</Link>

        {post.cover && (
          <img src={post.cover} alt={post.title} className="mt-4 w-full h-64 object-cover rounded-2xl" loading="lazy" />
        )}

        <h1 className="mt-6 text-3xl md:text-4xl font-extrabold text-slate-900">{post.title}</h1>
        <div className="mt-2 text-sm text-slate-500 flex flex-wrap items-center gap-2">
          {post.author && <span>By {post.author}</span>}
          {post.date && <span>• {formatDate(post.date)}</span>}
          {post.readTime && <span>• {post.readTime} min read</span>}
        </div>

        <Markdown content={post.content || ""} />
      </div>
    </article>
  );
}

/* Simple Markdown renderer (same as blog Post) */
function Markdown({ content = "" }) {
  const lines = content.split("\n");
  const nodes = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    if (line.trim().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const code = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      nodes.push(
        <pre key={`code-${i}`} className="mt-6 rounded-xl bg-slate-900 text-slate-100 p-4 overflow-auto">
          <code className={`language-${lang}`}>{code.join("\n")}</code>
        </pre>
      );
      i++;
      continue;
    }

    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const text = h[2];
      const Tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
      nodes.push(
        <Tag key={`h-${i}`} className={`mt-8 font-bold text-slate-900 ${level === 1 ? "text-3xl" : level === 2 ? "text-2xl" : "text-xl"}`}>
          {text}
        </Tag>
      );
      i++;
      continue;
    }

    if (line.trim().startsWith(">")) {
      nodes.push(
        <blockquote key={`q-${i}`} className="mt-6 border-l-4 border-slate-300 pl-4 italic text-slate-700">
          {line.replace(/^>\s?/, "")}
        </blockquote>
      );
      i++;
      continue;
    }

    const img = line.match(/^!\[(.*?)\]\((.*?)\)$/);
    if (img) {
      nodes.push(
        <img key={`img-${i}`} src={img[2]} alt={img[1]} className="mt-6 rounded-xl w-full h-auto" loading="lazy" />
      );
      i++;
      continue;
    }

    if (line.trim().match(/^[-*]\s+/)) {
      const items = [];
      while (i < lines.length && lines[i].trim().match(/^[-*]\s+/)) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      nodes.push(
        <ul key={`ul-${i}`} className="mt-4 list-disc pl-5 text-slate-700">
          {items.map((li, idx) => <li key={idx} className="mt-1">{li}</li>)}
        </ul>
      );
      continue;
    }

    if (line.trim().length) {
      nodes.push(<p key={`p-${i}`} className="mt-4 text-slate-700">{line}</p>);
    }
    i++;
  }

  return <div className="mt-6 prose prose-slate max-w-none">{nodes}</div>;
}
