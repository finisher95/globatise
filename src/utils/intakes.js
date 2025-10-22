// src/utils/intakes.js
export const INTAKES = {
  usa: [
    { label: "Spring", month: 1, day: 15 },
    { label: "Summer", month: 5, day: 15 },
    { label: "Fall", month: 9, day: 1 },
  ],
  canada: [
    { label: "Winter", month: 1, day: 15 },
    { label: "Spring", month: 5, day: 10 },
    { label: "Fall", month: 9, day: 5 },
  ],
  australia: [
    { label: "Sem 1", month: 2, day: 20 },
    { label: "Sem 2", month: 7, day: 20 },
    { label: "Trimester", month: 11, day: 5 },
  ],
  germany: [
    { label: "Summer", month: 4, day: 1 },
    { label: "Winter", month: 10, day: 1 },
  ],
  europe: [
    { label: "Fall", month: 9, day: 1 },
    { label: "Spring", month: 2, day: 15 },
    { label: "Summer", month: 6, day: 1 },
  ],
  "new-zealand": [
    { label: "Sem 1", month: 2, day: 20 },
    { label: "Sem 2", month: 7, day: 20 },
    { label: "Trimester", month: 11, day: 5 },
  ],
  "sea-middle-east": [
    { label: "Fall", month: 9, day: 1 },
    { label: "Spring", month: 2, day: 15 },
    { label: "Summer", month: 6, day: 1 },
  ],
  germany: [
    { label: "Jan–Mar", month: 1, day: 15 },
    { label: "Apr–Jun", month: 4, day: 15 },
    { label: "Jul–Dec", month: 7, day: 1 }
  ],
};


export function nextIntakeFor(destSlug, now = new Date()) {
  const plan = INTAKES[destSlug] || [];
  if (!plan.length) return null;
  const sorted = [...plan].sort((a, b) => a.month - b.month || a.day - b.day);
  const year = now.getFullYear();

  for (const it of sorted) {
    const d = new Date(year, it.month - 1, it.day, 23, 59, 59);
    if (d.getTime() > now.getTime()) return { label: it.label, date: d };
  }
  const first = sorted[0];
  return { label: first.label, date: new Date(year + 1, first.month - 1, first.day, 23, 59, 59) };
}

export function getTimeLeft(deadline) {
  const end = deadline instanceof Date ? deadline.getTime() : new Date(deadline).getTime();
  const now = Date.now();
  const diff = end - now;
  if (!Number.isFinite(end)) return null;
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((diff / (1000 * 60)) % 60));
  return { totalMs: diff, days, hours, minutes };
}

export const pad = (n) => n.toString().padStart(2, "0");
