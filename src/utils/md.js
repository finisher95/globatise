// Parses YAML-style front matter from markdown content

export function parseFrontMatter(raw = "") {
  try {
    if (typeof raw !== "string" || !raw.startsWith("---")) return { data: {}, content: raw || "" };
    const end = raw.indexOf("\n---", 3);
    if (end === -1) return { data: {}, content: raw || "" };

    const header = raw.slice(3, end).trim();
    const body = raw.slice(end + 4).trim();

    const data = {};
    header.split("\n").forEach((line) => {
      const idx = line.indexOf(":");
      if (idx === -1) return;
      const key = line.slice(0, idx).trim();
      let val = line.slice(idx + 1).trim();

      if (val.startsWith("[") && val.endsWith("]")) {
        val = val
          .slice(1, -1)
          .split(",")
          .map((s) => s.trim().replace(/^["']|["']$/g, ""));
      } else {
        val = val.replace(/^["']|["']$/g, "");
      }
      data[key] = val;
    });

    if (data.date) {
      const d = new Date(data.date);
      if (!isNaN(d)) data.date = d;
      else delete data.date;
    }
    if (typeof data.featured === "string") {
      data.featured = data.featured === "true";
    }
    if (data.readTime) {
      const n = Number(data.readTime);
      if (!Number.isNaN(n)) data.readTime = n;
    }

    return { data, content: body || "" };
  } catch (e) {
    console.error("Front-matter parse error:", e);
    return { data: {}, content: raw || "" };
  }
}

// Utility to format date like "Oct 5, 2025"
export function formatDate(d) {
  try {
    return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(d);
  } catch {
    return "";
  }
}
