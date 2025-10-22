// src/components/StudyPromptModal.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Auto-opening Study Prompt Modal
 * - auto-opens every page load (no localStorage lock)
 * - choose country, click "Talk to a counsellor"
 *   -> small confetti burst + navigate to /contact with hidden query params
 *
 * Replace none: it works out of the box if images exist under /images/flags/*.png
 */

const DESTS = [
  {
    slug: "usa",
    label: "USA",
    flag: "/images/flags/usa.png",
    hero: "/images/destinations/usa/hero.jpg",
  },
  {
    slug: "uk",
    label: "UK",
    flag: "/images/flags/uk.png",
    hero: "/images/destinations/uk/hero.jpg",
  },
  {
    slug: "canada",
    label: "Canada",
    flag: "/images/flags/canada.png",
    hero: "/images/destinations/canada/hero.jpg",
  },
  {
    slug: "australia",
    label: "Australia",
    flag: "/images/flags/australia.png",
    hero: "/images/destinations/australia/hero.jpg",
  },
];

export default function StudyPromptModal({ delay = 600 }) {
  const [open, setOpen] = useState(false);
  const [dest, setDest] = useState(DESTS[0].slug);
  const [confetti, setConfetti] = useState(false);
  const dialogRef = useRef(null);
  const navigate = useNavigate();

  // Auto-open on each page load (no 7-day lock)
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  // focus trap & escape
  useEffect(() => {
    if (!open) return;
    const focusables = dialogRef.current?.querySelectorAll(
      'a,button,select,input,textarea,[tabindex]:not([tabindex="-1"])'
    );
    const first = focusables?.[0];
    first?.focus();
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
      // basic tab trap
      if (e.key === "Tab" && focusables?.length) {
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    // prevent background scroll
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const meta = useMemo(() => DESTS.find((d) => d.slug === dest), [dest]);

  function goContact() {
    setConfetti(true);
    const params = new URLSearchParams({
      source: "study_prompt",
      destination: dest,
      action: "talk_to_counsellor",
    }).toString();

    // short confetti then navigate
    setTimeout(() => {
      navigate(`/contact?${params}`);
      setOpen(false);
      setConfetti(false);
    }, 550);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Study prompt"
    >
      <div
        className="absolute inset-0 bg-black/45"
        onClick={() => setOpen(false)}
      />

      <div
        ref={dialogRef}
        className="relative w-full max-w-lg mx-4 sm:mx-0 bg-white rounded-2xl overflow-hidden shadow-xl"
      >
        {/* Banner */}
        <div className="relative h-36 sm:h-40">
          <img
            src={meta.hero}
            alt={`${meta.label} hero`}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 hover:bg-white"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>

          <div className="absolute left-4 bottom-4 flex items-center gap-3">
            <img
              src={meta.flag}
              alt={meta.label}
              className="h-7 w-9 rounded-sm object-cover ring-1 ring-white/30"
            />
            <div className="text-white font-semibold drop-shadow">
              {meta.label}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-slate-900">
            Want to study in your dream country?
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Pick a destination — we’ll guide you end-to-end. (No spam)
          </p>

          <div className="mt-4 grid grid-cols-4 gap-2">
            {DESTS.map((d) => (
              <button
                key={d.slug}
                onClick={() => setDest(d.slug)}
                className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2 text-sm ${
                  dest === d.slug
                    ? "ring-2 ring-sky-500 border-sky-200"
                    : "border-slate-200"
                }`}
              >
                <img
                  src={d.flag}
                  alt={d.label}
                  className="h-4 w-6 rounded-sm object-cover"
                />
                <span className="text-slate-700 text-xs">{d.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={goContact}
              className="inline-flex items-center gap-2 rounded-lg bg-sky-600 text-white px-4 py-2 font-semibold hover:bg-sky-700"
            >
              Talk to a counsellor
            </button>

            <a
              href="https://calendly.com/viharikgowda95/30min"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Book on Calendly
            </a>
          </div>

          <p className="text-xs text-slate-500 mt-3">
            We’ll email/WhatsApp you within 24 hours. No spam.
          </p>
        </div>

        {/* confetti overlay */}
        {confetti && <ConfettiBurst />}
      </div>

      <style>{confettiCSS}</style>
    </div>
  );
}

/* ---------- small confetti ---------- */
function ConfettiBurst() {
  const pieces = Array.from({ length: 20 }).map((_, i) => {
    const left = Math.random() * 100;
    const delay = (Math.random() * 0.25).toFixed(2);
    const rotate = Math.floor(Math.random() * 360);
    const size = Math.random() > 0.5 ? 8 : 10;
    const colors = [
      "#06b6d4",
      "#0ea5e9",
      "#a855f7",
      "#22c55e",
      "#f59e0b",
      "#ef4444",
    ];
    const bg = colors[Math.floor(Math.random() * colors.length)];
    return { id: i, left, delay, rotate, size, bg };
  });

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <div className="relative w-full h-full">
        {pieces.map((p) => (
          <span
            key={p.id}
            className="confetti"
            style={{
              left: `${p.left}%`,
              top: "45%",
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

const confettiCSS = `
.confetti { position:absolute; border-radius:2px; opacity:0; animation:confetti-pop 0.55s ease-out forwards, confetti-fall 0.9s ease-in forwards; }
@keyframes confetti-pop { 0%{ transform: translateY(0) scale(0.7); opacity:0 } 40%{ transform: translateY(-18px) scale(1); opacity:1 } 100%{ transform: translateY(-10px) scale(1); opacity:1 } }
@keyframes confetti-fall { 0%{ transform: translateY(-8px) rotate(0deg);} 100%{ transform: translateY(60px) rotate(120deg); opacity:0; } }
`;
