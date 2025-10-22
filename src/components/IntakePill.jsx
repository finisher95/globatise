// src/components/IntakePill.jsx
import React from "react";
import { nextIntakeFor, getTimeLeft } from "../utils/intakes"; // keep your utils here

export default function IntakePill({ country, compact = false, className = "" }) {
  // compute next intake *synchronously* (no setState in effect)
  // nextIntakeFor should return { label, date } or null
  const next = React.useMemo(() => nextIntakeFor(country), [country]);

  // compute remaining time for display (keeps ticking if needed)
  const [left, setLeft] = React.useState(() => (next ? getTimeLeft(next.date) : null));

  React.useEffect(() => {
    if (!next?.date) {
      setLeft(null);
      return;
    }

    // update only if value changes (avoid unnecessary state writes)
    const tick = () => {
      const newLeft = getTimeLeft(next.date);
      // shallow compare important fields
      const changed =
        !left ||
        newLeft.days !== left.days ||
        newLeft.hours !== left.hours ||
        newLeft.minutes !== left.minutes;
      if (changed) setLeft(newLeft);
    };

    // first tick immediately (so UI is fresh)
    tick();

    const id = setInterval(tick, 1000);

    return () => clearInterval(id);
    // intentionally include only 'next.date' in deps so setInterval recreation only when intake changes
  }, [next?.date]); // <-- NOT missing deps and won't run each render

  // friendly label fallback
  const label = next?.label ?? "Next intake";
  const compactClass = compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-black/65 text-white ${compactClass} ${className}`}
      aria-live="polite"
    >
      <strong className="font-semibold tracking-wide">{label}</strong>
      {left && left.totalMs > 0 ? (
        <span className="opacity-80">
          {left.days}d {String(left.hours).padStart(2, "0")}h {String(left.minutes).padStart(2, "0")}m
        </span>
      ) : (
        <span className="opacity-80">Dates released soon</span>
      )}
    </span>
  );
}
