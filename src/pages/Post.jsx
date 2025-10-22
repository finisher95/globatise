import React from "react";
import { useParams, Link } from "react-router-dom";
import { parseFrontMatter, formatDate } from "../utils/md";

// IMPORTANT: glob path must be a static string literal and correct relative path.
// This assumes your file is at src/pages/blog/Post.jsx and content is at src/content/blog/*.md
const modules = import.meta.glob("../../content/blog/*.md", { as: "raw", eager: true });

export default function Post() {
  const { slug } = useParams();

  const post = React.useMemo(() => {
    try {
      for (const [path, raw] of Object.entries(modules || {})) {
        if (typeof raw !== "string") continue;
        const { data, content } = parseFrontMatter(raw);
        const s = (data?.slug || path.split("/").pop()?.replace(".md", "") || "").trim();
        if (s === slug) {
          return {
            ...data,
            slug: s,
            content: typeof content === "string" ? content : "",
          };
        }
      }
    } catch (e) {
      console.error("Error building post:", e);
    }
    return null;
  }, [slug]);

  React.useEffect(() => {
    document.title = post ? `${post.title} • Globatise` : "Post • Globatise";
  }, [post]);

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <p className="mt-2 text-slate-600">Please check the URL or go back to the blog.</p>
        <Link to="/blog" className="text-sky-700 hover:underline mt-4 inline-block">
          ← Back to Blog
        </Link>
      </section>
    );
  }

  return (
    <article className="py-10">
      <div className="max-w-3xl mx-auto px-4">
        <Link to="/blog" className="text-sky-700 hover:underline text-sm">← Back to Blog</Link>

        {post.cover ? (
          <img
            src={post.cover}
            alt={post.title || "Post cover"}
            className="mt-4 w-full h-64 object-cover rounded-2xl"
            loading="lazy"
          />
        ) : null}

        <h1 className="mt-6 text-3xl md:text-4xl font-extrabold text-slate-900">
          {post.title || post.slug}
        </h1>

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

/* Minimal markdown renderer with guards */
function Markdown({ content = "" }) {
  const lines = (content || "").split("\n");
  const nodes = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i] ?? "";

    // code fence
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
      i++; // skip closing ```
      continue;
    }

    // headings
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

    // blockquote
    if (line.trim().startsWith(">")) {
      nodes.push(
        <blockquote key={`q-${i}`} className="mt-6 border-l-4 border-slate-300 pl-4 italic text-slate-700">
          {line.replace(/^>\s?/, "")}
        </blockquote>
      );
      i++;
      continue;
    }

    // image
    const img = line.match(/^!\[(.*?)\]\((.*?)\)$/);
    if (img) {
      nodes.push(
        <img key={`img-${i}`} src={img[2]} alt={img[1]} className="mt-6 rounded-xl w-full h-auto" loading="lazy" />
      );
      i++;
      continue;
    }

    // list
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

    // paragraph
    if (line.trim().length) {
      nodes.push(<p key={`p-${i}`} className="mt-4 text-slate-700">{line}</p>);
    }
    i++;
  }

  return <div className="mt-6 prose prose-slate max-w-none">{nodes}</div>;
}
