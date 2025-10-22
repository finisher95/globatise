import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

/**
 * Small modal for Germany + Italy promo.
 * Props:
 *  - autoOpen (bool) : whether to attempt auto-open on mount
 *  - delay (ms)       : delay before auto-open (default 700)
 */
export default function GermanyModal({ autoOpen = false, delay = 700 }) {
  const [open, setOpen] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const dialogRef = useRef(null);
  const firstRef = useRef(null);
  const lastRef = useRef(null);
  const navigate = useNavigate();

  // auto open if requested
  useEffect(() => {
    if (!autoOpen) return;
    const t = setTimeout(() => setOpen(true), delay);
    return () => clearTimeout(t);
  }, [autoOpen, delay]);

  // focus trap + Esc
  useEffect(() => {
    if (!open) return;
    const focusables = dialogRef.current?.querySelectorAll(
      'a,button,input,textarea,select,[tabindex]:not([tabindex="-1"])'
    );
    if (focusables?.length) {
      firstRef.current = focusables[0];
      lastRef.current = focusables[focusables.length - 1];
      firstRef.current.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && focusables?.length) {
        if (e.shiftKey && document.activeElement === firstRef.current) {
          e.preventDefault();
          lastRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === lastRef.current) {
          e.preventDefault();
          firstRef.current?.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // CTA: navigate to /contact with tracking params; brief confetti animation
  function handleGetStarted() {
    setConfetti(true);
    const params = new URLSearchParams({
      source: "germany_promo",
      countries: "germany,italy",
      action: "get_started",
    }).toString();

    // small delay to allow confetti to show
    setTimeout(() => {
      navigate(`/contact?${params}`);
      setOpen(false);
      setConfetti(false);
    }, 600);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      aria-modal="true"
      role="dialog"
      aria-label="Germany & Italy study promo"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* modal */}
      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-md mx-auto rounded-2xl bg-white shadow-2xl overflow-hidden ring-1 ring-black/5"
      >
        {/* header: small visual with flags and title */}
        <header className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-sky-600 to-fuchsia-600">
          <div className="inline-flex items-center gap-2">
            <img
              src="/images/flags/germany.png"
              alt="Germany"
              className="h-7 w-9 rounded-sm object-cover ring-1 ring-white/40"
            />
            <img
              src="/images/flags/italy.png"
              alt="Italy"
              className="h-7 w-9 rounded-sm object-cover ring-1 ring-white/40"
            />
          </div>

          <div className="ml-2 text-white">
            <div className="text-sm font-semibold">Study in Germany & Italy</div>
            <div className="text-[12px] opacity-90">Top public universities • Scholarships • Fast review</div>
          </div>

          <button
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-md bg-white/20 text-white hover:bg-white/30"
          >
            ✕
          </button>
        </header>

        {/* body */}
        <div className="p-4">
          <p className="text-slate-800 font-semibold text-lg">Kickstart your Europe plan</p>
          <p className="mt-2 text-sm text-slate-600">
            Explore low-tuition public universities, free profile assessment, IELTS & SOP support, and a high success rate for offers.
          </p>

          {/* features: compact rows with icons */}
          <ul className="mt-4 grid grid-cols-2 gap-3">
            <FeatureRow icon={<GraduationIcon />} text="Top ranked public universities" />
            <FeatureRow icon={<StarIcon />} text="97% successful offer rate" />
            <FeatureRow icon={<Shield />} text="No tuition fee options (where applicable)" />
            <FeatureRow icon={<DocIcon />} text="Free profile assessment & SOP help" />
            <FeatureRow icon={<ClockIcon />} text="Fast application review" />
            <FeatureRow icon={<HeadsetIcon />} text="1:1 counsellor support" />
          </ul>

          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={handleGetStarted}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 text-white px-4 py-2 font-semibold hover:bg-sky-700 shadow"
            >
              Get Started
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </button>

            <button
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50"
            >
              Maybe later
            </button>
          </div>
        </div>

        {/* confetti layer */}
        {confetti && <SmallConfetti />}

      </div>
    </div>
  );
}

/* ---------- small helper components ---------- */

function FeatureRow({ icon, text }) {
  return (
    <li className="flex items-center gap-2 text-sm">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-slate-50 to-white ring-1 ring-slate-100">
        {icon}
      </span>
      <span className="text-slate-700">{text}</span>
    </li>
  );
}

/* ---------- simple SVG icons ---------- */
function GraduationIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-600" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 14l9-5-9-5-9 5 9 5z" />
      <path d="M12 14v7" />
      <path d="M7 18h10" />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 17.3 18.18 21 16.54 13.97 22 9.24 14.81 8.63 12 2 9.19 8.63 2 9.24 7.46 13.97 5.82 21z" />
    </svg>
  );
}
function Shield() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2 3 5v6c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11V5l-9-3z" />
    </svg>
  );
}
function DocIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
function HeadsetIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-700" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 15v-1a8 8 0 0 1 16 0v1" />
      <path d="M9 18H7a1 1 0 0 1-1-1v-3" />
      <path d="M15 18h2a1 1 0 0 0 1-1v-3" />
    </svg>
  );
}

/* ---------- tiny confetti (subtle) ---------- */
function SmallConfetti() {
  const pieces = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    left: 20 + Math.random() * 60,
    delay: (Math.random() * 0.3).toFixed(2),
    size: Math.random() > 0.5 ? 8 : 10,
    rot: Math.floor(Math.random() * 360),
    bg: ["#06b6d4", "#0ea5e9", "#a855f7", "#22c55e", "#f59e0b", "#ef4444"][
      Math.floor(Math.random() * 6)
    ],
  }));

  return (
    <div className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden">
      <div className="relative w-full h-24">
        {pieces.map((p) => (
          <span
            key={p.id}
            className="absolute rounded-sm opacity-0 animate-confetti"
            style={{
              left: `${p.left}%`,
              top: "22%",
              width: p.size,
              height: p.size * 0.6,
              background: p.bg,
              transform: `rotate(${p.rot}deg)`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        .animate-confetti {
          animation: conf-pop .45s ease-out forwards, conf-fall .9s ease-in forwards;
        }
        @keyframes conf-pop {
          0% { transform: translateY(0) scale(.6); opacity: 0 }
          40% { transform: translateY(-14px) scale(1); opacity: 1 }
          100% { transform: translateY(-8px) scale(1); opacity: 1 }
        }
        @keyframes conf-fall {
          0% { transform: translateY(-8px) rotate(0deg); opacity: 1 }
          100% { transform: translateY(70px) rotate(120deg); opacity: 0 }
        }
      `}</style>
    </div>
  );
}
