// src/pages/Contact.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Contact page with Formspree integration (AJAX).
 * - Reads ?country=...&source=... and pre-fills a hidden field
 * - Shows success/error UI and confetti on success
 *
 * Replace FORMSPREE_ENDPOINT with your actual form endpoint if needed.
 */

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdkwzlpy"; // <-- replace if different

export default function Contact() {
  const { search } = useLocation();
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const preCountry = params.get("country") || "";
  const preSource = params.get("source") || params.get("utm_source") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    if (preCountry) {
      setNotes((n) => (n ? `${n}\n\n` : "") + `Interested in: ${preCountry}`);
    }
  }, [preCountry]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    // Minimal validation
    if (!name || !email) {
      setStatus("error");
      setSubmitting(false);
      return;
    }

    const payload = {
      name,
      email,
      phone,
      notes,
      country: preCountry,
      source: preSource || "website_contact",
    };

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        setConfetti(true);
        // clear form (but keep note about country)
        setName("");
        setEmail("");
        setPhone("");
        setNotes((_) => `Interested in: ${preCountry}`);
        // hide confetti after animation
        setTimeout(() => setConfetti(false), 1200);
      } else {
        const body = await res.json().catch(() => ({}));
        console.error("Formspree error", body);
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-900">Contact Us</h1>
      <p className="text-sm text-slate-600 mt-2">
        Leave your details and our counsellors will contact you within 24 hours.
      </p>

      {preCountry && (
        <div className="mt-4 rounded-lg bg-sky-50 border border-sky-100 p-3 text-sm text-sky-700">
          Interested in <strong>{preCountry}</strong>. We'll prioritise your request.
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <input
          placeholder="Phone / WhatsApp (optional)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
        />

        <textarea
          placeholder="Tell us about your background & goals (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400 min-h-[120px]"
        />

        {/* Hidden tracking fields */}
        <input type="hidden" name="country" value={preCountry} />
        <input type="hidden" name="source" value={preSource || "website_contact"} />

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-sky-600 text-white px-4 py-2 font-semibold hover:bg-sky-700 disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send message"}
          </button>

          {status === "success" && (
            <div className="text-sm text-emerald-700">Thanks — we’ll email you shortly.</div>
          )}
          {status === "error" && (
            <div className="text-sm text-rose-600">Something went wrong. Please try again.</div>
          )}
        </div>
      </form>

      {/* Confetti on success */}
      {confetti && <ConfettiBurst />}

      <style>{CONFETTI_CSS}</style>
    </div>
  );
}

/* ---------- small confetti same as modal ---------- */
function ConfettiBurst() {
  const pieces = Array.from({ length: 28 }).map((_, i) => {
    const left = Math.random() * 100;
    const delay = (Math.random() * 0.35).toFixed(2);
    const rotate = Math.floor(Math.random() * 360);
    const size = Math.random() > 0.5 ? 8 : 10;
    const colors = ["#06b6d4", "#0ea5e9", "#a855f7", "#22c55e", "#f59e0b", "#ef4444"];
    const bg = colors[Math.floor(Math.random() * colors.length)];
    return { id: i, left, delay, rotate, size, bg };
  });

  return (
    <div className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden">
      <div className="relative w-full h-80">
        {pieces.map((p) => (
          <span
            key={p.id}
            className="confetti"
            style={{
              left: `${p.left}%`,
              top: "15%",
              width: `${p.size}px`,
              height: `${p.size * 0.6}px`,
              background: p.bg,
              transform: `rotate(${p.rotate}deg)`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

const CONFETTI_CSS = `
.confetti {
  position: absolute;
  border-radius: 2px;
  opacity: 0;
  animation: confetti-pop 0.55s ease-out forwards, confetti-fall 0.9s ease-in forwards;
}
@keyframes confetti-pop {
  0%   { transform: translateY(0) scale(0.7); opacity: 0; }
  40%  { transform: translateY(-18px) scale(1); opacity: 1; }
  100% { transform: translateY(-10px) scale(1); opacity: 1; }
}
@keyframes confetti-fall {
  0%   { transform: translateY(-8px) rotate(0deg); }
  100% { transform: translateY(220px) rotate(120deg); opacity: 0; }
}
`;
