// src/pages/destinations/DestinationDetail.jsx
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import IntakePill from "../../components/IntakePill";
import VideoModal from "../../components/VideoModal";

/* ---------- DESTINATION DATA ---------- */
const DEST_DATA = {
  usa: {
    name: "United States",
    slug: "usa",
    flagImg: "/images/flags/usa.png",
    heroImg: "/images/destinations/usa/hero.jpg",
    heroAlt: "USA campus skyline at dusk",
    kicker: "Study in the USA",
    headline: "Innovation, research, and global industry links.",
    overview:
      "The USA hosts many of the world’s top-ranked universities with flexible curricula and deep ties to tech, finance, and research.",
    quote: {
      text: "Education is the most powerful weapon which you can use to change the world.",
      author: "Nelson Mandela",
      bg: "/images/destinations/usa/hero.jpg",
    },
    intakes: [
      { name: "Fall", months: "Aug–Sep", notes: "Primary intake (widest choice)", img: "/images/destinations/usa/intakes/fall.jpg", alt: "USA fall intake" },
      { name: "Spring", months: "Jan–Feb", notes: "Great option for many programs", img: "/images/destinations/usa/intakes/spring.jpg", alt: "USA spring intake" },
      { name: "Summer", months: "May–Jun", notes: "Limited programs", img: "/images/destinations/usa/intakes/summer.jpg", alt: "USA summer intake" },
    ],
    topUniversities: [
      { name: "MIT", img: "/images/destinations/usa/universities/mit.jpg", alt: "MIT campus" },
      { name: "Stanford University", img: "/images/destinations/usa/universities/stanford.jpg", alt: "Stanford campus" },
      { name: "Harvard University", img: "/images/destinations/usa/universities/harvard.jpg", alt: "Harvard campus" },
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "USD $20k–$55k / yr", img: "/images/destinations/usa/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "USD $12k–$20k / yr", img: "/images/destinations/usa/costs/living.jpg", alt: "Living" },
    },
    visa: [
      "F-1 student visa for most full-time programs.",
      "I-20 from university + SEVIS fee payment.",
      "Visa interview scheduling and documentation.",
    ],
    scholarships: ["University merit awards", "Graduate RA/TA & tuition waivers", "Fulbright / external funding"],
  },

  uk: {
    name: "United Kingdom",
    slug: "uk",
    flagImg: "/images/flags/uk.png",
    heroImg: "/images/destinations/uk/hero.jpg",
    heroAlt: "UK campus",
    kicker: "Study in the UK",
    headline: "One-year master’s and world-class research heritage.",
    overview: "UK degrees are globally recognized, often shorter, and supported by strong research ecosystems.",
    quote: { text: "A good education is a foundation for a better future.", author: "Elizabeth Warren", bg: "/images/destinations/uk/hero.jpg" },
    intakes: [
      { name: "Fall", months: "Sep–Oct", notes: "Primary intake", img: "/images/destinations/uk/intakes/fall.jpg", alt: "UK fall intake" },
      { name: "Winter", months: "Jan", notes: "Popular for many master’s", img: "/images/destinations/uk/intakes/winter.jpg", alt: "UK winter intake" },
      { name: "Spring/Summer", months: "Apr–Jun", notes: "Fewer programs", img: "/images/destinations/uk/intakes/spring.jpg", alt: "UK spring intake" },
    ],
    topUniversities: [
      { name: "University of Oxford", img: "/images/destinations/uk/universities/oxford.jpg", alt: "Oxford" },
      { name: "University of Cambridge", img: "/images/destinations/uk/universities/cambridge.jpg", alt: "Cambridge" },
      { name: "Imperial College London", img: "/images/destinations/uk/universities/imperial.jpg", alt: "Imperial College London" },
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "£12k–£35k / yr", img: "/images/destinations/uk/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "£10k–£18k / yr", img: "/images/destinations/uk/costs/living.jpg", alt: "Living" },
    },
    visa: ["Student Route visa; CAS from university.", "Proof of funds & English proficiency.", "Healthcare surcharge payment."],
    scholarships: ["Chevening", "Commonwealth", "University merit awards"],
  },

  canada: {
    name: "Canada",
    slug: "canada",
    flagImg: "/images/flags/canada.png",
    heroImg: "/images/destinations/canada/hero.jpg",
    heroAlt: "Canada campus",
    kicker: "Study in Canada",
    headline: "Quality education & post-study work opportunities.",
    overview: "Canada is renowned for high-quality programs, welcoming policies, and PGWP pathways.",
    quote: { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci", bg: "/images/destinations/canada/hero.jpg" },
    intakes: [
      { name: "Fall", months: "Sep", notes: "Primary intake (largest choice)", img: "/images/destinations/canada/intakes/fall.jpg", alt: "Canada fall intake" },
      { name: "Winter", months: "Jan", notes: "Second most common", img: "/images/destinations/canada/intakes/winter.jpg", alt: "Canada winter intake" },
      { name: "Spring/Summer", months: "May", notes: "Limited programs", img: "/images/destinations/canada/intakes/spring.jpg", alt: "Canada spring intake" },
    ],
    topUniversities: [
      { name: "University of Toronto", img: "/images/destinations/canada/universities/uot.jpg", alt: "University of Toronto" },
      { name: "UBC", img: "/images/destinations/canada/universities/ubc.jpg", alt: "University of British Columbia" },
      { name: "McGill University", img: "/images/destinations/canada/universities/mcgill.jpg", alt: "McGill University" },
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "CAD $15k–$40k / yr", img: "/images/destinations/canada/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "CAD $10k–$18k / yr", img: "/images/destinations/canada/costs/living.jpg", alt: "Living" },
    },
    visa: ["Study Permit; SDS for some countries.", "Funds proof (GIC common for SDS).", "Biometrics & medicals as applicable."],
    scholarships: ["Entrance scholarships", "Provincial awards", "TA/RA funding"],
  },

  australia: {
    name: "Australia",
    slug: "australia",
    flagImg: "/images/flags/australia.png",
    heroImg: "/images/destinations/australia/hero.jpg",
    heroAlt: "Australia campus",
    kicker: "Study in Australia",
    headline: "Top universities, great lifestyle, strong outcomes.",
    overview: "Australia blends academic excellence with vibrant cities, strong student support, and industry links.",
    quote: { text: "The beautiful thing about learning is that no one can take it away from you.", author: "B.B. King", bg: "/images/destinations/australia/hero.jpg" },
    intakes: [
      { name: "Sem 1", months: "Feb–Mar", notes: "Primary intake", img: "/images/destinations/australia/intakes/sem1.jpg", alt: "Australia semester 1" },
      { name: "Sem 2", months: "Jul–Aug", notes: "Secondary intake", img: "/images/destinations/australia/intakes/sem2.jpg", alt: "Australia semester 2" },
      { name: "Trimester", months: "Varies", notes: "By institution", img: "/images/destinations/australia/intakes/other.jpg", alt: "Australia trimester" },
    ],
    topUniversities: [
      { name: "University of Melbourne", img: "/images/destinations/australia/universities/melbourne.jpg", alt: "University of Melbourne" },
      { name: "University of Sydney", img: "/images/destinations/australia/universities/sydney.jpg", alt: "University of Sydney" },
      { name: "ANU", img: "/images/destinations/australia/universities/anu.jpg", alt: "Australian National University" },
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "AUD $20k–$45k / yr", img: "/images/destinations/australia/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "AUD $18k–$25k / yr", img: "/images/destinations/australia/costs/living.jpg", alt: "Living" },
    },
    visa: ["Student visa (subclass 500).", "Genuine Student (GS) + financial capacity.", "OSHC mandatory."],
    scholarships: ["Destination Australia", "Uni merit awards", "RTP (research) funding"],
  },

  "sea-middle-east": {
    name: "Southeast Asia & Middle East",
    slug: "sea-middle-east",
    flagImg: "/images/flags/sea-me.png",
    heroImg: "/images/destinations/sea-me/hero.jpg",
    heroAlt: "Campus skyline in Southeast Asia / Middle East",
    kicker: "Study in SEA & Middle East",
    headline: "Affordable options, fast-growing universities, and regional links.",
    overview:
      "Southeast Asia and parts of the Middle East host a mix of fast-rising universities, English-medium programs and growing scholarship opportunities — great for cost-conscious students and those seeking regional industry ties.",
    quote: {
      text: "A mind once stretched by a new idea never regains its original dimensions.",
      author: "Oliver Wendell Holmes Sr.",
      bg: "/images/destinations/sea-me/hero.jpg",
    },
    intakes: [
      { name: "Fall", months: "Aug–Sep", notes: "Main intake", img: "/images/destinations/sea-me/intakes/fall.jpg", alt: "Fall intake" },
      { name: "Spring", months: "Feb–Mar", notes: "Secondary intake", img: "/images/destinations/sea-me/intakes/spring.jpg", alt: "Spring intake" },
      { name: "Rolling", months: "Varies", notes: "Many private institutions accept year-round", img: "/images/destinations/sea-me/intakes/rolling.jpg", alt: "Rolling admissions" }
    ],
    topUniversities: [
      { name: "National University (example)", img: "/images/destinations/sea-me/universities/univ1.jpg", alt: "Campus" },
      { name: "International Tech University (example)", img: "/images/destinations/sea-me/universities/univ2.jpg", alt: "Campus" },
      { name: "Regional Business School (example)", img: "/images/destinations/sea-me/universities/univ3.jpg", alt: "Campus" }
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "USD $4k–$18k / yr", img: "/images/destinations/sea-me/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "USD $4k–$12k / yr", img: "/images/destinations/sea-me/costs/living.jpg", alt: "Living" }
    },
    visa: [
      "Varies by country — many offer student visas with limited work rights.",
      "Local embassy requirements, proof of funds and acceptance letter.",
      "Some countries require medical checks and police clearance."
    ],
    scholarships: [
      "University entrance scholarships",
      "Government & regional grants",
      "Merit-based tuition waivers"
    ]
  },
  
  europe: {
    name: "Europe",
    slug: "europe",
    flagImg: "/images/flags/europe.png",
    heroImg: "/images/destinations/europe/hero.jpg",
    heroAlt: "European campus or city skyline",
    kicker: "Study in Europe",
    headline: "High-quality education, diverse cultures, and strong research.",
    overview:
      "European countries offer a wide range of programs — from low-cost public universities to prestigious research institutions. Plenty of scholarship and work-after-study options depending on nation.",
    quote: {
      text: "The world is a book and those who do not travel read only one page.",
      author: "Saint Augustine",
      bg: "/images/destinations/europe/hero.jpg",
    },
    intakes: [
      { name: "Fall", months: "Sep–Oct", notes: "Major intake for many countries", img: "/images/destinations/europe/intakes/fall.jpg", alt: "Fall intake" },
      { name: "Spring", months: "Feb–Mar", notes: "Available for many programs", img: "/images/destinations/europe/intakes/spring.jpg", alt: "Spring intake" },
      { name: "Summer", months: "May–Jun", notes: "Limited programs", img: "/images/destinations/europe/intakes/summer.jpg", alt: "Summer intake" }
    ],
    topUniversities: [
      { name: "ETH Zurich", img: "/images/destinations/europe/universities/eth.jpg", alt: "ETH Zurich" },
      { name: "University of Amsterdam", img: "/images/destinations/europe/universities/amsterdam.jpg", alt: "University of Amsterdam" },
      { name: "LMU Munich", img: "/images/destinations/europe/universities/lmu.jpg", alt: "LMU Munich" }
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "€0–€20k / yr (varies widely)", img: "/images/destinations/europe/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "€8k–€18k / yr", img: "/images/destinations/europe/costs/living.jpg", alt: "Living" }
    },
    visa: [
      "Student visa / residence permit per country (Schengen rules vary).",
      "Some countries require proof of health insurance and funds.",
      "Post-study work and residency options differ by nation; check each country."
    ],
    scholarships: [
      "Erasmus+ exchanges & grants",
      "Government scholarships (country-specific)",
      "University scholarships and fee waivers"
    ]
  },
  
  "new-zealand": {
    name: "New Zealand",
    slug: "new-zealand",
    flagImg: "/images/flags/new-zealand.png",
    heroImg: "/images/destinations/new-zealand/hero.jpg",
    heroAlt: "New Zealand campus / scenic campus",
    kicker: "Study in New Zealand",
    headline: "Safe, welcoming campuses and strong post-study pathways.",
    overview:
      "New Zealand offers student-centered universities, high quality of life, and clear post-study work rights for many graduates — attractive for research and applied degrees.",
    quote: {
      text: "Education is not preparation for life; education is life itself.",
      author: "John Dewey",
      bg: "/images/destinations/new-zealand/hero.jpg",
    },
    intakes: [
      { name: "Sem 1", months: "Feb–Mar", notes: "Main intake", img: "/images/destinations/new-zealand/intakes/sem1.jpg", alt: "Semester 1" },
      { name: "Sem 2", months: "Jul–Aug", notes: "Secondary intake", img: "/images/destinations/new-zealand/intakes/sem2.jpg", alt: "Semester 2" },
      { name: "Trimester", months: "Nov–Dec", notes: "Varies by provider", img: "/images/destinations/new-zealand/intakes/trimester.jpg", alt: "Trimester" }
    ],
    topUniversities: [
      { name: "University of Auckland", img: "/images/destinations/new-zealand/universities/auckland.jpg", alt: "University of Auckland" },
      { name: "University of Otago", img: "/images/destinations/new-zealand/universities/otago.jpg", alt: "University of Otago" },
      { name: "Victoria University of Wellington", img: "/images/destinations/new-zealand/universities/vuw.jpg", alt: "Victoria University" }
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "NZD $18k–$35k / yr", img: "/images/destinations/new-zealand/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "NZD $14k–$20k / yr", img: "/images/destinations/new-zealand/costs/living.jpg", alt: "Living" }
    },
    visa: [
      "Student visa with work rights (part-time during study).",
      "Proof of funds, acceptance/offer letter, and health/character requirements.",
      "Post-study work visas available for eligible qualifications."
    ],
    scholarships: [
      "Government & university scholarships",
      "Commonwealth & international awards (country-dependent)",
      "Research scholarships and assistantships"
    ]
  },

  germany: {
    name: "Germany",
    slug: "germany",
    flagImg: "/images/flags/germany.png",
    heroImg: "/images/destinations/germany/hero.jpg",
    heroAlt: "German university / campus",
    kicker: "Study in Germany",
    headline: "High-quality public universities & affordable tuition.",
    overview:
      "Germany is home to world-class public universities (many with low or no tuition fees), strong engineering and STEM programs, and attractive post-study work options.",
    quote: {
      text: "You must be the change you wish to see in the world.",
      author: "Mahatma Gandhi",
      bg: "/images/destinations/germany/hero.jpg",
    },
    intakes: [
      {
        name: "Jan–Mar",
        months: "Jan–Mar",
        notes: "Common for some programs & applied courses",
        img: "/images/destinations/germany/intakes/jan-mar.jpg",
        alt: "Winter / spring intake",
      },
      {
        name: "Apr–Jun",
        months: "Apr–Jun",
        notes: "Spring / summer intakes for selected courses",
        img: "/images/destinations/germany/intakes/apr-jun.jpg",
        alt: "Spring intake",
      },
      {
        name: "Jul–Dec",
        months: "Jul–Dec",
        notes: "Many institutions accept rolling applicants in this window",
        img: "/images/destinations/germany/intakes/jul-dec.jpg",
        alt: "Summer / autumn intake",
      },
    ],
    topUniversities: [
      { name: "TU Munich", img: "/images/destinations/germany/universities/tum.jpg", alt: "Technical University of Munich" },
      { name: "LMU Munich", img: "/images/destinations/germany/universities/lmu.jpg", alt: "LMU Munich" },
      { name: "RWTH Aachen", img: "/images/destinations/germany/universities/rwth.jpg", alt: "RWTH Aachen" }
    ],
    costs: {
      tuition: { label: "Typical Tuition", value: "€0–€3k / yr (public universities vary)", img: "/images/destinations/germany/costs/tuition.jpg", alt: "Tuition" },
      living: { label: "Typical Living", value: "€10k–€13k / yr", img: "/images/destinations/germany/costs/living.jpg", alt: "Living" }
    },
    visa: [
      "Student visa (national D visa) for study longer than 90 days.",
      "Proof of financing (blocked account / scholarship) and acceptance letter.",
      "Residence permit after arrival for enrolment and study."
    ],
    scholarships: [
      "DAAD scholarships",
      "University merit scholarships",
      "Research assistantships (RA)"
    ]
  },
  
};

/* ---------- ICONS ---------- */
function PassportIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <circle cx="12" cy="10" r="3" />
      <path d="M8 15h8" />
    </svg>
  );
}
function CardIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 14h4" />
    </svg>
  );
}
function FormIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="3" width="12" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </svg>
  );
}
function BioIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="8" r="3" />
      <path d="M5 21a7 7 0 0 1 14 0" />
      <path d="M3 8h2M19 8h2M12 3v2M7 5l1.5 1.5M16.5 6.5L18 5" />
    </svg>
  );
}
function InterviewIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="3" />
      <path d="M2 21v-1a6 6 0 0 1 6-6" />
      <rect x="13" y="5" width="9" height="10" rx="2" />
      <path d="M15 8h5M15 11h5" />
    </svg>
  );
}
function ApprovalIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 12l3 3 5-5" />
    </svg>
  );
}

/* ---------- MAIN COMPONENT ---------- */
export default function DestinationDetail() {
  const { slug } = useParams();
  const data = DEST_DATA[slug?.toLowerCase()];
  if (!data) return <NotFound />;

  // Video modal state
  const [playVideo, setPlayVideo] = useState(null);

  const videoSrc = `/videos/${data.slug}-hero.mp4`; // optional file; use external host for big files

  return (
    <>
      <article className="max-w-6xl mx-auto px-4 md:px-6 py-10 space-y-16">
        {/* HERO */}
        <section className="relative rounded-2xl overflow-hidden shadow">
          {/* Desktop video */}
          <div className="hidden md:block relative">
            <video
              className="w-full h-[52vh] object-cover"
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              poster={data.heroImg}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/10" />

            <div className="absolute inset-0 flex items-center">
              <div className="px-8 md:px-12">
                <div className="flex items-center gap-3 mb-3">
                  <img src={data.flagImg} alt={`${data.name} flag`} className="w-8 h-8 object-contain rounded-sm" />
                  <span className="uppercase tracking-widest text-sm text-white/90">{data.kicker}</span>
                </div>

                <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-3xl leading-tight">{data.headline}</h1>
                <p className="mt-4 text-white/90 max-w-2xl">{data.overview}</p>

                <div className="mt-6 flex items-center gap-4">
                  <Link to="/contact" className="inline-block px-5 py-2 bg-white text-sky-700 font-semibold rounded-lg hover:bg-slate-100 transition">Book a Free Consultation</Link>

                  <IntakePill country={data.slug} compact className="bg-black/60 text-white" />

                  <button
                    onClick={() => setPlayVideo("https://res.cloudinary.com/demo/video/upload/elephants.mp4")}
                    className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-sm font-semibold hover:bg-white shadow"
                    aria-label={`Play ${data.name} campus video`}
                  >
                    ▶ Watch campus
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile image */}
          <div className="md:hidden relative">
            <img src={data.heroImg} alt={data.heroAlt} className="w-full h-72 object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute inset-0 flex items-end">
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <img src={data.flagImg} alt={`${data.name} flag`} className="w-6 h-6 object-contain rounded-sm" />
                  <span className="uppercase tracking-widest text-xs text-white/90">{data.kicker}</span>
                </div>
                <h1 className="text-2xl font-extrabold text-white">{data.headline}</h1>
              </div>
            </div>
          </div>
        </section>

        {/* INTAKES */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Intakes</h2>
          <div className="relative">
            <div className="hidden md:block absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-slate-200" />

            <div className="grid md:grid-cols-3 gap-5 overflow-x-auto snap-x snap-mandatory md:overflow-visible md:snap-none">
              {data.intakes.map((x, i) => (
                <div key={i} className="snap-center md:snap-none">
                  <div className="rounded-xl overflow-hidden shadow-md bg-white">
                    <div className="aspect-[16/10] bg-slate-100">
                      <img src={x.img} alt={x.alt} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-3">
                        <span className="hidden md:inline-block h-3 w-3 rounded-full bg-sky-600"></span>
                        <p className="font-semibold">{x.name}</p>
                      </div>
                      <p className="text-gray-600">{x.months}</p>
                      {x.notes && <p className="text-gray-500 text-sm mt-1">{x.notes}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* UNIVERSITIES */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Top Universities</h2>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
            {data.topUniversities.map((u) => {
              const videoForUni = `/videos/${data.slug}-${u.name.replace(/\s+/g, "").toLowerCase()}-tour.mp4`;
              return (
                <figure
                  key={u.name}
                  className="mb-4 break-inside-avoid rounded-2xl overflow-hidden shadow group bg-white cursor-pointer"
                  onClick={() => setPlayVideo(videoForUni)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter") setPlayVideo(videoForUni); }}
                >
                  <img src={u.img} alt={u.alt} className="w-full h-auto group-hover:scale-[1.02] transition" loading="lazy" />
                  <figcaption className="p-3 bg-white/90 backdrop-blur">{u.name}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        {/* PARALLAX QUOTE */}
        {data.quote && (
          <section className="relative my-4" aria-label={`${data.name} inspirational quote`}>
            <div className="parallax h-[220px] md:h-[260px] rounded-2xl shadow overflow-hidden" style={{ backgroundImage: `url(${data.quote.bg || data.heroImg})` }}>
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
              <figure className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 text-center">
                <blockquote className="text-white text-xl md:text-2xl leading-relaxed max-w-3xl">“{data.quote.text}”</blockquote>
                {data.quote.author && <figcaption className="mt-3 text-white/80 text-sm md:text-base">— {data.quote.author}</figcaption>}
              </figure>
            </div>
          </section>
        )}

        {/* COSTS */}
        <section>
          <h2 className="text-xl font-semibold mb-4">Costs (Typical)</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {["tuition", "living"].map((k) => {
              const c = data.costs[k];
              return (
                <div key={k} className="relative overflow-hidden rounded-2xl shadow">
                  <img src={c.img} alt={c.alt} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-black/30 to-transparent" />
                  <div className="relative p-6 text-white">
                    <p className="uppercase tracking-widest text-xs text-white/80">{c.label}</p>
                    <p className="mt-2 text-3xl font-extrabold">{c.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* VISA BASICS */}
        <section aria-labelledby="visa-illustrations">
          <h2 id="visa-illustrations" className="text-xl font-semibold mb-2">Visa Basics</h2>
          <p className="text-gray-500 mb-4 text-sm">A quick visual guide to the steps you’ll complete.</p>

          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-white to-transparent md:hidden" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-white to-transparent md:hidden" />

            <ul className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:snap-none">
              {[
                { title: "Get I-20 / CAS", caption: "Offer accepted; your school issues the document.", Icon: PassportIcon, accent: "from-sky-500 to-sky-600" },
                { title: "Pay SEVIS / Fees", caption: "Pay SEVIS (US) or application fees (UK/CA/AU).", Icon: CardIcon, accent: "from-emerald-500 to-emerald-600" },
                { title: "Fill Application", caption: "Complete DS-160 / Student Route / Study Permit forms.", Icon: FormIcon, accent: "from-violet-500 to-violet-600" },
                { title: "Biometrics", caption: "Fingerprinting & photo at VAC/ASC.", Icon: BioIcon, accent: "from-amber-500 to-amber-600" },
                { title: "Interview", caption: "Attend the interview (if required).", Icon: InterviewIcon, accent: "from-rose-500 to-rose-600" },
                { title: "Visa Decision", caption: "Get your passport back with visa.", Icon: ApprovalIcon, accent: "from-cyan-500 to-cyan-600" },
              ].map(({ title, caption, Icon, accent }, i) => (
                <li key={i} className="snap-center md:snap-none group min-w-[240px] md:min-w-0 rounded-2xl border bg-white shadow-sm hover:shadow transition overflow-hidden">
                  <div className={`h-28 bg-gradient-to-br ${accent} relative`}>
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
                    <div className="h-full w-full flex items-center justify-center">
                      <Icon className="w-16 h-16 text-white drop-shadow group-hover:scale-105 group-hover:-rotate-1 transition-transform duration-300" />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-gray-600 mt-1">{caption}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Key requirements */}
          {Array.isArray(data?.visa) && data.visa.length > 0 && (
            <section className="mt-10 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-sky-100 text-sky-700 text-lg">📋</span>
                <h3 className="text-lg font-semibold text-slate-800">Key Visa Requirements</h3>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2">
                {data.visa.map((v, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">
                      <div className="h-5 w-5 flex items-center justify-center rounded-full bg-sky-600 text-white text-xs font-bold">✓</div>
                    </div>
                    <p className="text-slate-700 text-sm leading-relaxed">{v}</p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 text-xs text-gray-500">Requirements may vary slightly by country or program. Our advisors will help ensure your documentation is correct.</div>
            </section>
          )}
        </section>

        {/* SCHOLARSHIPS */}
        <section>
          <h2 className="text-xl font-semibold mb-2">Scholarships</h2>
          <p className="text-gray-500 mb-6 text-sm">Explore popular funding options you can target.</p>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.scholarships.map((s, i) => (
              <li key={i} className="group">
                <div className="p-[1px] rounded-2xl bg-gradient-to-br from-fuchsia-500 via-sky-500 to-emerald-500">
                  <div className="h-full rounded-2xl bg-white shadow-sm group-hover:shadow-md transition overflow-hidden">
                    <div className="relative h-20 bg-gradient-to-r from-sky-600 to-fuchsia-600">
                      <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
                      <div className="absolute -bottom-6 right-3 h-16 w-16 rounded-full bg-white/15 blur-xl" />
                      <div className="absolute inset-0 flex items-center gap-3 px-4">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white text-2xl shadow">🎓</span>
                        <p className="text-white font-semibold truncate">{s}</p>
                      </div>
                    </div>

                    <div className="p-4">
                      <p className="text-sm text-gray-600">Merit/need-based awards from universities or external bodies. Check eligibility, deadlines and required documents (SOP, LORs, transcripts).</p>

                      <div className="mt-4 flex items-center gap-2 text-sm">
                        <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">✓ Merit</span>
                        <span className="inline-flex items-center gap-1 text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full">✓ International</span>
                      </div>

                      <div className="mt-4">
                        <a href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm font-semibold hover:bg-slate-800 transition">
                          Get shortlist help
                          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-xs text-gray-500">Tip: scholarships update each intake. We match you with options based on your profile and deadlines.</div>
        </section>

        {/* CTA */}
        <div className="text-center">
          <Link to="/contact" className="inline-block px-6 py-3 bg-sky-600 text-white rounded-lg font-semibold hover:bg-sky-700 transition">Book a Free Consultation</Link>
        </div>
      </article>

      {/* Video modal mounted at top-level of this page (outside article) */}
      <VideoModal open={!!playVideo} src={playVideo} poster={data.heroImg} onClose={() => setPlayVideo(null)} />
    </>
  );
}

/* ---------- NotFound ---------- */
function NotFound() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-4">Destination not found</h1>
      <p className="text-gray-600 mb-6">Please check the URL or pick a country from the list.</p>
      <Link to="/destinations" className="text-sky-600 font-medium hover:underline">← Back to Destinations</Link>
    </section>
  );
}
