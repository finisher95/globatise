// src/components/VideoModal.jsx
import React, { useEffect, useRef } from "react";

export default function VideoModal({ open, onClose, src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-3xl mx-4 sm:mx-0 bg-black rounded-xl overflow-hidden shadow-lg">
        <button onClick={onClose} className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90">✕</button>
        <video ref={ref} src={src} poster={poster} controls autoPlay style={{ width: "100%", height: "auto", display: "block" }} />
      </div>
    </div>
  );
}
