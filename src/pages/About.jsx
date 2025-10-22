import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * About page with parallax hero + creative sections.
 * - Put team photos under public/images/team/<name>.jpg or use the placeholder links below.
 * - Parallax is performed with a tiny scroll listener (requestAnimationFrame).
 */

const TEAM = [
  {
    name: "Viharik Gowda",
    role: "Founder & Head Counsellor",
    years: 8,
    bio:
      "Admissions strategist who crafts personalised shortlists and application roadmaps. Focus: STEM & Business Masters.",
    photo: "/images/team/viharik.jpg",
    linkedin: "https://www.linkedin.com/in/viharik-gowda",
  },
  {
    name: "Rahul Menon",
    role: "Visa & Compliance Head",
    years: 7,
    bio:
      "Visa specialist with deep knowledge of F-1, Student Route, Study Permits and employer-sponsored work visas.",
    photo: "/images/team/rahul.jpg",
    linkedin: "https://www.linkedin.com/in/rahul-menon",
  },
  {
    name: "Ananya Roy",
    role: "Senior SOP Editor",
    years: 6,
    bio:
      "Editor & storytelling lead. Turns academic journeys into persuasive SOPs and scholarship essays.",
    photo: "/images/team/ananya.jpg",
    linkedin: "https://www.linkedin.com/in/ananya-roy",
  },
];

const STATS = [
  { k: "20k+", t: "Students counselled" },
  { k: "700+", t: "Partner universities" },
  { k: "94%", t: "Visa success rate" },
  { k: "₹20Cr+", t: "Scholarships secured" },
];

const TIMELINE = [
  {
    year: "2018",
    title: "Founded",
    desc: "Globatise started as a student-run counselling cell and quickly grew into a full advisory firm.",
  },
  {
    year: "2020",
    title: "Scale-up",
    desc: "Expanded team, added SOP editors and visa specialists; started partnerships with universities.",
  },
  {
    year: "2023",
    title: "Scholarship Drive",
    desc: "Placed students into prestigious programs with assisted scholarship submissions totalling crores.",
  },
];

export default function About() {
  const layer1 = useRef(null); // far bg
  const layer2 = useRef(null); // mid bg
  const layer3 = useRef(null); // hero content shift
  const rafRef = useRef(null);
  const lastY = useRef(0);

  // simple parallax: on scroll, move layers at different speeds
  useEffect(() => {
    function onScroll() {
      lastY.current = window.scrollY;
      if (rafRef.current == null) {
        rafRef.current = requestAnimationFrame(() => {
          const y = lastY.current;
          if (layer1.current) layer1.current.style.transform = `translateY(${y * 0.06}px)`;
          if (layer2.current) layer2.current.style.transform = `translateY(${y * 0.12}px)`;
          if (layer3.current) layer3.current.style.transform = `translateY(${y * 0.03}px)`;
          rafRef.current = null;
        });
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // small fade-in for sections
  useEffect(() => {
    const els = document.querySelectorAll("[data-fade]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("opacity-100", "translate-y-0");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-6", "transition", "duration-700", "ease-out");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="bg-white text-slate-900">
      {/* HERO with layered parallax backgrounds */}
      <header className="relative overflow-hidden h-[60vh] md:h-[68vh]">
        {/* far background (subtle pattern or city skyline) */}
        <div
          ref={layer1}
          className="absolute inset-0 -z-20 bg-[url('/images/hero/hero-fallback.jpg')] bg-cover bg-center"
          style={{ transform: "translateY(0px)", willChange: "transform", filter: "saturate(0.9) brightness(0.75)" }}
        />

        {/* mid overlay (blurred gradient + pattern) */}
        <div
          ref={layer2}
          className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-black/10 to-transparent"
          style={{ transform: "translateY(0px)", willChange: "transform" }}
        />

        {/* hero content container */}
        <div
          ref={layer3}
          className="max-w-6xl mx-auto px-6 h-full relative flex items-center"
          style={{ transform: "translateY(0px)", willChange: "transform" }}
        >
          <div className="w-full md:w-2/3 text-white py-12 md:py-20">
            <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs tracking-wide">Trusted • Practical • Transparent</span>
            <h1 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight drop-shadow-lg">
              Globatise — Your partner for studying & working abroad
            </h1>
            <p className="mt-4 max-w-xl text-sm md:text-lg text-white/90 drop-shadow">
              Personalised shortlists, scholarship strategy, visa guidance and pre-departure support — all tailored to your profile.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-sky-700 px-4 py-2 rounded-lg font-semibold shadow hover:scale-[1.02] transition-transform">
                Book a Free Call
              </Link>
              <a href="/resources" className="inline-flex items-center gap-2 border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition">
                Read our Guides
              </a>
            </div>

            <div className="mt-8 flex gap-4 items-center text-sm">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                <strong className="text-white">94%</strong>
                <span className="text-white/90">visa success</span>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
                <strong className="text-white">₹20Cr+</strong>
                <span className="text-white/90">scholarships secured</span>
              </div>
            </div>
          </div>

          {/* decorative card on right */}
          <div className="hidden md:block w-80 ml-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl bg-white">
              <img src="/images/hero/promo-campus.jpg" alt="Promo" className="w-full h-44 object-cover" />
              <div className="p-4">
                <div className="font-semibold text-slate-900">Free Profile Review</div>
                <div className="text-sm text-slate-600 mt-2">Shortlist + scholarship estimate in 48 hours</div>
                <div className="mt-3">
                  <Link to="/contact" className="inline-block bg-sky-600 text-white px-3 py-2 rounded-lg text-sm">Get Started</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MISSION + VALUES */}
      <section className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-8" data-fade>
        <div>
          <h2 className="text-2xl font-bold">Our Mission</h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            We help students find the right program — not the most expensive one. Data-driven shortlists, honest advice and hands-on support until you land.
          </p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <ValueCard title="Personalised" desc="Profile-first shortlists, realistic chances and target fits." emoji="👤" />
            <ValueCard title="Scholarship-first" desc="Hunt for awards early — reduce your total cost." emoji="🎓" />
            <ValueCard title="Practical" desc="Mock interviews, visa checklists, pre-departure briefings." emoji="🧭" />
            <ValueCard title="Transparent" desc="Clear pricing and no surprise fees." emoji="💎" />
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-white p-6 shadow-sm">
          <h3 className="font-semibold">How we work</h3>
          <ol className="mt-4 space-y-3 text-slate-700">
            <li><strong>1.</strong> Free discovery call — goals & timeline.</li>
            <li><strong>2.</strong> Profile review & shortlist (2–3 target tiers).</li>
            <li><strong>3.</strong> Applications, SOP editing & submission support.</li>
            <li><strong>4.</strong> Visa preparation & pre-departure help.</li>
          </ol>

          <div className="mt-6 flex gap-3">
            <Link to="/contact" className="rounded-lg bg-sky-600 text-white px-4 py-2 font-semibold">Talk to an Advisor</Link>
            <Link to="/resources" className="rounded-lg border px-4 py-2 text-slate-700">View Guides</Link>
          </div>
        </div>
      </section>

      {/* TIMELINE (creative) */}
      <section className="py-12 bg-white" data-fade>
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold text-slate-900">Our Journey</h3>
          <div className="mt-8 space-y-6">
            {TIMELINE.map((t, i) => (
              <div key={t.year} className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold">{t.year}</div>
                </div>
                <div>
                  <div className="font-semibold">{t.title}</div>
                  <p className="text-sm text-slate-600 mt-1">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-10 bg-gradient-to-r from-sky-50 to-white" data-fade>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.k} className="rounded-2xl bg-white p-6 shadow-sm text-center">
                <div className="text-2xl font-extrabold text-slate-900">{s.k}</div>
                <div className="mt-1 text-sm text-slate-600">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-14 bg-white" data-fade>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold">Meet the core team</h3>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">Small, experienced team — deep expertise across admissions, visas and essays.</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((p) => (
              <TeamCard key={p.name} person={p} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 bg-slate-50" data-fade>
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold">FAQ</h3>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <FAQItem q="How long before intake should I start?" a="Ideally 8–12 months. If you have test scores, we can fast-track certain applications." />
            <FAQItem q="Do you charge for shortlists?" a="Shortlists & initial counselling are free. Paid services apply for essay editing and premium application bundles." />
            <FAQItem q="Can you help with scholarships?" a="Yes — we actively search & advise on eligibility; we help with application strategy and essays." />
            <FAQItem q="What about visa success?" a="We prepare you with mock interviews and document checks — final decision rests with consulates." />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-white" data-fade>
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h4 className="text-2xl font-bold">Ready to plan your move?</h4>
          <p className="mt-3 text-slate-600">Book a free 20-minute consultation — we’ll map a step-by-step plan for your goals.</p>
          <div className="mt-6">
            <Link to="/contact" className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-sky-700">Book a Free Call</Link>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-sm text-slate-500 bg-white">© {new Date().getFullYear()} Globatise — Global counselling, local care.</footer>
    </div>
  );
}

/* ---------- Small subcomponents ---------- */

function ValueCard({ title, desc, emoji }) {
  return (
    <div className="rounded-2xl p-4 bg-white shadow-sm flex items-start gap-4">
      <div className="text-2xl">{emoji}</div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-600 mt-1">{desc}</div>
      </div>
    </div>
  );
}

function TeamCard({ person }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm text-left flex flex-col items-center">
      <div className="relative -mt-12">
        <img
          src={person.photo}
          alt={person.name}
          className="h-28 w-28 rounded-full object-cover ring-4 ring-white shadow-md"
        />
      </div>
      <div className="mt-4 text-center">
        <div className="font-semibold text-slate-900">{person.name}</div>
        <div className="text-xs text-slate-500">{person.role} • {person.years} yrs</div>
        <p className="mt-3 text-sm text-slate-600">{person.bio}</p>
        <div className="mt-4">
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="text-sky-600 text-sm hover:underline inline-flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden><path d="M19 0h-14a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5v-14a5 5 0 00-5-5zm-11 19h-3v-10h3v10zm-1.5-11.3a1.75 1.75 0 110-3.5 1.75 1.75 0 010 3.5zm13.5 11.3h-3v-5.5c0-1.315-.026-3.01-1.833-3.01-1.833 0-2.115 1.432-2.115 2.91v5.6h-3v-10h2.887v1.366h.041c.402-.762 1.382-1.566 2.846-1.566 3.041 0 3.605 2.002 3.605 4.603v5.597z"/></svg>
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4">
      <button className="w-full text-left flex items-center justify-between" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <div>
          <div className="font-medium">{q}</div>
          <div className="text-xs text-slate-400">{open ? "Hide" : "Read"}</div>
        </div>
        <div className={`text-slate-600 transition-transform ${open ? "rotate-180" : ""}`}>
          ▼
        </div>
      </button>
      {open && <div className="mt-3 text-sm text-slate-600">{a}</div>}
    </div>
  );
}
