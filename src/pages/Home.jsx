// src/pages/Home.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import StudyPromptModal from "../components/StudyPromptModal";

/**
 * Home page — improved hero layout + slide-over behaviour
 *
 * Notes:
 * - Put hero images in /public/images/hero/hero-fallback.jpg and hero-mobile.jpg
 * - Place flags/logos under /public/images/...
 */

const VISA_DATA = {
  study: [
    {
      id: "usa-f1",
      country: "USA",
      countrySlug: "usa",
      visaType: "F-1 (Student Visa)",
      short: "Top research universities, work options with CPT/OPT.",
      nextIntake: { label: "Fall", month: 9, day: 1 },
      details:
        "F-1 is the most common US student visa. Requires I-20 from university; SEVIS fee; visa interview. Work: CPT during studies, OPT after graduation.",
      docs: [
        "Valid passport",
        "I-20 issued by school",
        "Financial proof (bank/statements)",
        "Academic transcripts and test scores",
      ],
      thumbnail: "/images/destinations/usa/hero.jpg",
    },
    {
      id: "uk-student",
      country: "United Kingdom",
      countrySlug: "uk",
      visaType: "Student Route",
      short: "One-year masters, strong research & scholarships.",
      nextIntake: { label: "Sep Intake", month: 9, day: 5 },
      details:
        "Student Route requires CAS from the university, proof of funds, and healthcare surcharge. Post-study work routes available (Graduate visa).",
      docs: ["CAS", "Bank statements", "TB test (if applicable)", "Passport"],
      thumbnail: "/images/destinations/uk/hero.jpg",
    },
    {
      id: "canada-study",
      country: "Canada",
      countrySlug: "canada",
      visaType: "Study Permit",
      short: "PGWP is a strong post-study pathway.",
      nextIntake: { label: "Fall", month: 9, day: 5 },
      details:
        "Study Permit: letter of acceptance, proof of funds (GIC in SDS countries), biometrics, and medicals if required.",
      docs: ["LOA", "Proof of funds", "Passport", "Biometrics"],
      thumbnail: "/images/destinations/canada/hero.jpg",
    },
    {
      id: "aus-subclass500",
      country: "Australia",
      countrySlug: "australia",
      visaType: "Subclass 500",
      short: "Good student support and work rights (part-time).",
      nextIntake: { label: "Sem 1", month: 2, day: 20 },
      details:
        "Subclass 500 requires COE, funds proof, OSHC (health cover). Many universities offer industry links and internships.",
      docs: ["COE", "Proof of funds", "OSHC", "Passport"],
      thumbnail: "/images/destinations/australia/hero.jpg",
    },
  ],

  work: [
    {
      id: "usa-h1b",
      country: "USA",
      countrySlug: "usa",
      visaType: "H-1B / Work Visa",
      short: "Skilled worker route via employer sponsorship.",
      details:
        "H-1B requires employer sponsorship through petition. Cap-subject; lottery-based. Other options: O-1, L-1, TN (NAFTA).",
      docs: ["Job offer", "Employer petition", "Qualifications", "Passport"],
      thumbnail: "/images/destinations/usa/hero.jpg",
    },
    {
      id: "canada-pnp",
      country: "Canada",
      countrySlug: "canada",
      visaType: "Express Entry & PNP",
      short: "Skilled immigration pathways to PR.",
      details:
        "Express Entry and Provincial Nominee Programs provide routes to work and PR based on points, job offers, or nomination.",
      docs: [
        "Passport",
        "Language tests",
        "Work experience",
        "Educational credentials",
      ],
      thumbnail: "/images/destinations/canada/hero.jpg",
    },
    {
      id: "uk-sponsor",
      country: "United Kingdom",
      countrySlug: "uk",
      visaType: "Skilled Worker Visa",
      short: "Employer sponsored roles in the UK.",
      details:
        "Requires skilled job offer from licensed sponsor, minimum salary threshold, and English proof.",
      docs: ["Job offer", "Sponsorship certificate", "English proof"],
      thumbnail: "/images/destinations/uk/hero.jpg",
    },
    {
      id: "aus-temp",
      country: "Australia",
      countrySlug: "australia",
      visaType: "Temporary Skill Shortage",
      short: "Employer-sponsored short-term work visas.",
      details:
        "TSS visa allows employers to sponsor workers in skilled roles for up to 4 years depending on stream.",
      docs: ["Sponsorship", "Skills assessment", "Passport"],
      thumbnail: "/images/destinations/australia/hero.jpg",
    },
  ],
};

export default function Home() {
  const [mode, setMode] = React.useState("study"); // "study" | "work"
  const [selected, setSelected] = React.useState(null); // selected card
  const navigate = useNavigate();

  function openCard(card) {
    setSelected(card);
    // lock body scroll
    document.body.style.overflow = "hidden";
  }
  function closeCard() {
    setSelected(null);
    document.body.style.overflow = "";
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* HERO */}
      <header className="relative">
        {/* background layer - full-bleed but constrained height */}
        <div className="absolute inset-x-0 top-0 -z-10">
          {/* Desktop: video (if available) or fallback image */}
          <div className="hidden md:block h-[56vh] min-h-[420px] overflow-hidden">
            {/* Use a video when you have a compressed one; the poster acts as fallback */}
            <video
              className="w-full h-full object-cover"
              src="/videos/hero-campus.mp4"
              poster="/images/hero/hero-fallback.jpg"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* Mobile: smaller image */}
          <div className="md:hidden h-72 overflow-hidden">
            <img
              src="/images/hero/hero-mobile.jpg"
              alt="Students on campus"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
          </div>
        </div>

        {/* overlay to make text readable */}
        <div className="absolute inset-x-0 top-0 h-[56vh] min-h-[420px] md:block -z-5 pointer-events-none">
          <div className="h-full w-full bg-gradient-to-b from-slate-900/35 via-transparent to-white/0" />
        </div>

        {/* boxed content above image */}
        <div className="relative z-20 max-w-6xl mx-auto px-4 py-12 md:py-20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-2xl text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow">
                Study or Work Abroad — Clear pathways, expert counselling.
              </h1>
              <p className="mt-3 text-white/90 max-w-xl drop-shadow">
                Shortlists, applications, scholarships, and visa support —
                end-to-end guidance tailored to you.
              </p>

              <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                <button
                  onClick={() => setMode("study")}
                  className={`px-4 py-2 rounded-xl font-semibold ${
                    mode === "study"
                      ? "bg-white text-sky-700"
                      : "bg-white/90 text-slate-700"
                  } shadow`}
                >
                  Study
                </button>
                <button
                  onClick={() => setMode("work")}
                  className={`px-4 py-2 rounded-xl font-semibold ${
                    mode === "work"
                      ? "bg-white text-sky-700"
                      : "bg-white/90 text-slate-700"
                  } shadow`}
                >
                  Work
                </button>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-700"
                >
                  Book Free Consultation
                </Link>
              </div>
            </div>

            <div className="hidden md:block w-80 h-56 rounded-2xl overflow-hidden shadow-lg border border-white/10">
              {/* quick promo card */}
              <img
                src="/images/hero/promo-campus.jpg"
                alt="Promo"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* spacer so next section doesn't tuck under hero */}
      <div className="h-8 md:h-12" />

      {/* MAIN */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        {/* KEY FEATURES */}
        <section className="grid md:grid-cols-3 gap-6 -mt-6 mb-8">
          <Feature
            title="Personal Shortlists"
            desc="University and program shortlists matched to your profile."
            emoji="🎯"
          />
          <Feature
            title="SOP & Essays"
            desc="Editors who craft a compelling application story."
            emoji="✍️"
          />
          <Feature
            title="Visa & Interview Prep"
            desc="Step-by-step visa guidance and mock interviews."
            emoji="🛂"
          />
        </section>

        {/* Visa cards grid */}
        <section className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              Popular {mode === "study" ? "Study" : "Work"} Visas
            </h2>
            <div className="text-sm text-slate-500">
              {VISA_DATA[mode].length} options
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISA_DATA[mode].map((v) => (
              <button
                key={v.id}
                onClick={() => openCard(v)}
                className="group text-left rounded-2xl overflow-hidden bg-gradient-to-br from-white to-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition transform hover:-translate-y-1"
                aria-haspopup="dialog"
              >
                <div className="relative h-40">
                  <img
                    src={v.thumbnail}
                    alt={`${v.country} ${v.visaType}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute left-3 bottom-3 flex items-center gap-3">
                    <img
                      src={`/images/flags/${v.countrySlug}.png`}
                      alt={v.country}
                      className="h-6 w-8 rounded-sm object-cover ring-1 ring-white/40"
                    />
                    <div className="text-white">
                      <div className="font-semibold">{v.country}</div>
                      <div className="text-xs">{v.visaType}</div>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-slate-700 font-semibold">{v.visaType}</p>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                    {v.short}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-xs text-slate-500">Next intake</div>
                    {v.nextIntake ? (
                      <div className="text-sm font-medium text-slate-900">
                        {v.nextIntake.label}
                      </div>
                    ) : (
                      <div className="text-sm text-slate-500">Varies</div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS strip */}
        <section className="mt-8 py-8 px-4 bg-gradient-to-b from-sky-50 to-white rounded-2xl">
          <h3 className="text-xl font-semibold mb-4">How Globatise helps</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <ProcessStep
              n="1"
              title="Free Counselling"
              text="Understand goals & timeline."
            />
            <ProcessStep
              n="2"
              title="Shortlist"
              text="Programs with best admit chances."
            />
            <ProcessStep
              n="3"
              title="Applications"
              text="SOPs, LORs, portal submissions."
            />
            <ProcessStep
              n="4"
              title="Visa & Pre-departure"
              text="Mock interviews, checklists & flights."
            />
          </div>
        </section>

        {/* Testimonials placeholder */}
        <section className="mt-8">
          <h3 className="text-xl font-semibold mb-4">What students say</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            <Testimonial
              name="Aisha"
              place="UBC"
              text="They helped me get multiple admits and scholarship!"
            />
            <Testimonial
              name="Rohit"
              place="Warwick"
              text="Timeline planning + mocks made visas easy."
            />
            <Testimonial
              name="Meera"
              place="ASU"
              text="SOP editors are top-notch."
            />
          </div>
        </section>
      </main>

      {/* Slide-over detail */}
      {selected && (
        <SlideOver
          card={selected}
          onClose={closeCard}
          // close first, clear overflow, then navigate to contact with params
          onContact={() => {
            // close the slide over and restore scroll first
            closeCard();
            const q = new URLSearchParams({
              source: "home_card",
              dest: selected.country,
              visa: selected.visaType,
            }).toString();
            // small delay to allow confetti to show if any
            setTimeout(() => {
              navigate(`/contact?${q}`);
            }, 100);
          }}
        />
      )}
    </div>
  );
}

/* --------- helpers --------- */

function Feature({ title, desc, emoji }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm flex items-start gap-3">
      <div className="text-3xl">{emoji}</div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-500 mt-1">{desc}</div>
      </div>
    </div>
  );
}

function ProcessStep({ n, title, text }) {
  return (
    <div className="rounded-2xl p-4 bg-white shadow-sm">
      <div className="inline-flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-sky-600 text-white flex items-center justify-center font-bold">
          {n}
        </div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-slate-600 mt-1">{text}</div>
        </div>
      </div>
    </div>
  );
}

function Testimonial({ name, place, text }) {
  return (
    <figure className="rounded-2xl p-4 bg-white shadow-sm">
      <div className="font-semibold">
        {name} <span className="text-xs text-slate-400">• {place}</span>
      </div>
      <blockquote className="mt-2 text-slate-600 text-sm">“{text}”</blockquote>
    </figure>
  );
}

/* Slide-over component with tiny confetti */
function SlideOver({ card, onClose, onContact }) {
  const panelRef = React.useRef(null);
  const [confetti, setConfetti] = React.useState(false);

  React.useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleContact() {
    // flash confetti then call parent's onContact
    setConfetti(true);
    setTimeout(() => {
      setConfetti(false);
      onContact();
    }, 550);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <aside
        ref={panelRef}
        className="relative w-full sm:max-w-3xl mx-4 sm:mx-0 bg-white rounded-t-xl sm:rounded-2xl overflow-hidden shadow-lg"
      >
        <div className="h-44 relative">
          <img
            src={card.thumbnail}
            alt={`${card.country} hero`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/90 hover:bg-white"
          >
            ✕
          </button>
          <div className="absolute left-4 bottom-4 text-white">
            <div className="flex items-center gap-3">
              <img
                src={`/images/flags/${card.countrySlug}.png`}
                alt={card.country}
                className="h-7 w-9 rounded-sm object-cover ring-1 ring-white/30"
              />
              <div>
                <div className="font-bold text-lg">{card.country}</div>
                <div className="text-sm">{card.visaType}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <p className="text-slate-700">{card.details}</p>

          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold">Documents required</h4>
              <ul className="mt-2 list-disc list-inside text-sm text-slate-600">
                {(card.docs || []).map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold">Next intake</h4>
              <div className="mt-2">
                {card.nextIntake ? (
                  <div className="inline-flex items-center gap-3 bg-slate-100 rounded-lg px-3 py-2">
                    <div className="text-sm text-slate-600">
                      {card.nextIntake.label}
                    </div>
                    <div className="text-xs text-slate-500">Approx. date</div>
                  </div>
                ) : (
                  <div className="text-sm text-slate-500">Varies by program</div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={handleContact}
              className="rounded-lg bg-sky-600 text-white px-4 py-2 font-semibold hover:bg-sky-700"
            >
              Talk to a counsellor
            </button>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              View checklist
            </a>
          </div>
        </div>

        {/* confetti overlay */}
        {confetti && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              {Array.from({ length: 18 }).map((_, i) => {
                const left = Math.random() * 100;
                const delay = (Math.random() * 0.2).toFixed(2);
                const rotate = Math.floor(Math.random() * 360);
                const size = Math.random() > 0.5 ? 8 : 10;
                const colors = ["#06b6d4", "#0ea5e9", "#a855f7", "#22c55e", "#f59e0b", "#ef4444"];
                const bg = colors[Math.floor(Math.random() * colors.length)];
                return (
                  <span
                    key={i}
                    style={{
                      left: `${left}%`,
                      top: "40%",
                      width: `${size}px`,
                      height: `${size * 0.6}px`,
                      background: bg,
                      transform: `rotate(${rotate}deg)`,
                      position: "absolute",
                      borderRadius: 2,
                      opacity: 0,
                      animation: `confetti-pop 0.55s ease-out ${delay}s forwards, confetti-fall 0.9s ease-in ${delay}s forwards`,
                    }}
                  />
                );
              })}
            </div>
            <style>{`
              @keyframes confetti-pop {
                0% { transform: translateY(0) scale(0.7); opacity: 0; }
                40% { transform: translateY(-18px) scale(1); opacity: 1; }
                100% { transform: translateY(-10px) scale(1); opacity: 1; }
              }
              @keyframes confetti-fall {
                0% { transform: translateY(-8px) rotate(0deg); }
                100% { transform: translateY(60px) rotate(120deg); opacity: 0; }
              }
            `}</style>
          </div>
        )}
      </aside>
    </div>
  );
}
