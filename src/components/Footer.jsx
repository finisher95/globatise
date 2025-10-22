// src/components/Footer.jsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-24 w-full text-slate-200 relative">
      {/* Premium background (deep gradient + subtle grid) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B1220] via-[#0A0F1A] to-[#06090F]" />
      <div className="absolute inset-0 -z-10 opacity-[0.06] bg-[radial-gradient(ellipse_at_top,white_0%,transparent_50%)]" />
      <div className="absolute inset-0 -z-10 opacity-[0.05] bg-[linear-gradient(90deg,rgba(255,255,255,.4)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,.4)_1px,transparent_1px)] bg-[size:36px_36px]" />

      {/* Accent top rule */}
      <div className="h-1 bg-gradient-to-r from-sky-500 via-fuchsia-500 to-emerald-500 opacity-70" />

      {/* Top band */}
      <div className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand + socials */}
            <div className="md:col-span-2">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center ring-1 ring-white/15">
                  <span className="text-xl font-extrabold tracking-tight text-white">
                    G
                  </span>
                </div>
                <span className="text-2xl font-extrabold tracking-tight text-white">
                  Globatise
                </span>
              </Link>
              <p className="mt-3 text-slate-400 max-w-md">
                Study‑abroad guidance from shortlisting to visas. Scholarships,
                SOPs, and end‑to‑end support.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <SocialIcon href="https://instagram.com" label="Instagram">
                  <InstagramIcon />
                </SocialIcon>
                <SocialIcon href="https://www.linkedin.com" label="LinkedIn">
                  <LinkedinIcon />
                </SocialIcon>
                <SocialIcon href="https://x.com" label="X / Twitter">
                  <XIcon />
                </SocialIcon>
                <SocialIcon href="https://youtube.com" label="YouTube">
                  <YouTubeIcon />
                </SocialIcon>
              </div>
            </div>

            {/* Destinations */}
            <div>
              <Heading icon={<GlobeIcon />} title="Destinations" />
              <ul className="mt-3 space-y-3 text-slate-300">
                <li className="flex items-center gap-2">
                  <img
                    src="/images/flags/usa.png"
                    alt="USA"
                    className="h-4 w-6 rounded-sm object-cover"
                  />
                  <Link className="hover:text-white" to="/destinations/usa">
                    USA
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <img
                    src="/images/flags/uk.png"
                    alt="UK"
                    className="h-4 w-6 rounded-sm object-cover"
                  />
                  <Link className="hover:text-white" to="/destinations/uk">
                    UK
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <img
                    src="/images/flags/canada.png"
                    alt="Canada"
                    className="h-4 w-6 rounded-sm object-cover"
                  />
                  <Link className="hover:text-white" to="/destinations/canada">
                    Canada
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <img
                    src="/images/flags/australia.png"
                    alt="Australia"
                    className="h-4 w-6 rounded-sm object-cover"
                  />
                  <Link
                    className="hover:text-white"
                    to="/destinations/australia"
                  >
                    Australia
                  </Link>
                  <Link to="/destinations/germany" className="hover:underline">
                    Germany
                  </Link>
                  <Link to="/destinations/europe" className="hover:underline">
                    Europe
                  </Link>
                  <Link
                    to="/destinations/sea-middle-east"
                    className="hover:underline"
                  >
                    SEA & Middle East
                  </Link>
                  <Link
                    to="/destinations/new-zealand"
                    className="hover:underline"
                  >
                    New Zealand
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <Heading icon={<BookOpenIcon />} title="Resources" />
              <ul className="mt-3 space-y-2 text-slate-300">
                <li>
                  <Link className="hover:text-white" to="/resources">
                    Blog / Guides
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-white"
                    to="/resources/how-to-write-sop"
                  >
                    SOP Writing
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-white" to="/resources/ielts-tips">
                    IELTS Tips
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-white"
                    to="/resources/visa-checklist"
                  >
                    Visa Checklist
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Middle band */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-3">
        {/* Contact */}
        <div>
          <Heading icon={<PhoneSquareIcon />} title="Contact" />
          <ul className="mt-3 space-y-3 text-slate-300">
            <li>
              <a
                href="tel:+919999999999"
                className="hover:text-white flex items-center gap-2"
              >
                <BadgeIcon>
                  <PhoneIcon />
                </BadgeIcon>{" "}
                +91 99999 99999
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919999999999"
                className="hover:text-white flex items-center gap-2"
                target="_blank"
                rel="noreferrer"
              >
                <BadgeIcon>
                  <WhatsAppIcon />
                </BadgeIcon>{" "}
                WhatsApp us
              </a>
            </li>
            <li>
              <a
                href="mailto:hello@globatise.com"
                className="hover:text-white flex items-center gap-2"
              >
                <BadgeIcon>
                  <MailIcon />
                </BadgeIcon>{" "}
                hello@globatise.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <BadgeIcon className="mt-0.5">
                <MapPinIcon />
              </BadgeIcon>
              <span>
                Globatise, MG Road, Bengaluru
                <br />
                Karnataka 560001, India
              </span>
            </li>
            <li className="pt-2">
              <a
                href="https://calendly.com/viharikgowda95/30min"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500/90 hover:bg-sky-400 text-white px-3 py-2 text-sm font-semibold transition shadow ring-1 ring-white/15"
              >
                Book a Consultation
                <ArrowIcon />
              </a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <Heading icon={<BuildingIcon />} title="Company" />
          <ul className="mt-3 space-y-2 text-slate-300">
            <li>
              <Link className="hover:text-white" to="/about">
                About
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/contact">
                Contact
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/careers">
                Careers
              </Link>
            </li>
            <li>
              <Link className="hover:text-white" to="/events">
                Events
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <Heading icon={<NewsletterIcon />} title="Newsletter" />
          <p className="mt-3 text-slate-400 text-sm">
            Get intake timelines, scholarship alerts and visa tips — straight to
            your inbox.
          </p>
          <form
            className="mt-4 flex items-center gap-2"
            action="https://formspree.io/f/your_form_id" // ← replace with your Formspree ID
            method="POST"
          >
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg bg-white/5 border border-white/10 px-3 py-2 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/70"
            />
            <button
              type="submit"
              className="rounded-lg bg-white text-slate-950 px-4 py-2 font-semibold hover:bg-slate-200 transition"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-xs text-slate-500">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-black/10">
        <div className="max-w-6xl mx-auto px-4 py-5 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-slate-400">
            © {new Date().getFullYear()} Globatise • Study Abroad Counselling
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-slate-400 hover:text-white">
              Privacy
            </Link>
            <Link to="/terms" className="text-slate-400 hover:text-white">
              Terms
            </Link>
            <Link to="/sitemap" className="text-slate-400 hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ——— Little helpers ——— */
function Heading({ icon, title }) {
  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
        <span className="text-white/90">{icon}</span>
      </span>
      <h3 className="text-sm uppercase tracking-wider text-slate-300">
        {title}
      </h3>
    </div>
  );
}
function BadgeIcon({ children, className = "" }) {
  return (
    <span
      className={`inline-flex h-6 w-6 items-center justify-center rounded-md bg-white/10 ring-1 ring-white/15 ${className}`}
    >
      <span className="text-white/90">{children}</span>
    </span>
  );
}
function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition ring-1 ring-white/15"
      title={label}
    >
      <span className="text-white">{children}</span>
    </a>
  );
}

/* ——— Tiny SVGs ——— */
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a5.5 5.5 0 1 1 0 11.001A5.5 5.5 0 0 1 12 7.5zm6-1.25a1 1 0 1 1-2.001-.001A1 1 0 0 1 18 6.25z" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8.98h5V24H0zM8.98 8.98H14v2.05h.08c.7-1.32 2.42-2.71 4.97-2.71 5.31 0 6.29 3.49 6.29 8.03V24h-5v-6.86c0-1.64-.03-3.76-2.29-3.76-2.29 0-2.64 1.79-2.64 3.64V24h-5z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M18.244 2H21l-7.5 8.57L22.5 22H15l-5.244-6.22L4.5 22H2l8.244-9.414L1.5 2H9l4.756 5.85L18.244 2z" />
    </svg>
  );
}
function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.3 3.5 12 3.5 12 3.5s-7.3 0-9.4.6A3 3 0 0 0 .5 6.2 32 32 0 0 0 0 12a32 32 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c2.1.6 9.4.6 9.4.6s7.3 0 9.4-.6a3 3 0 0 0 2.1-2.1A32 32 0 0 0 24 12a32 32 0 0 0-.5-5.8zM9.8 15.5v-7l6.2 3.5-6.2 3.5z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20" />
    </svg>
  );
}
function BookOpenIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M2 4h8v16H2zM14 4h8v16h-8z" />
      <path d="M10 4l4 0M10 20l4 0" />
    </svg>
  );
}
function PhoneSquareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 7h8" />
      <path d="M7 16a10 10 0 0 0 10 0" />
    </svg>
  );
}
function BuildingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 7h2M7 11h2M7 15h2M15 7h2M15 11h2M15 15h2" />
      <path d="M3 19h18" />
    </svg>
  );
}
function NewsletterIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8l9 6 9-6" />
    </svg>
  );
}
function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.86 19.86 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.89.32 1.76.59 2.6a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.57-1.25a2 2 0 0 1 2.11-.45c.84.27 1.71.47 2.6.59A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-3.5 h-3.5" fill="currentColor">
      <path d="M19.11 17.56c-.2-.1-1.2-.6-1.39-.67-.19-.07-.33-.1-.47.1-.14.2-.54.67-.66.81-.12.14-.24.15-.44.05-.2-.1-.85-.31-1.63-1a6.03 6.03 0 0 1-1.11-1.37c-.12-.2 0-.31.09-.41.09-.1.2-.24.3-.36.1-.12.14-.2.21-.33.07-.14.03-.25-.02-.35-.05-.1-.47-1.13-.64-1.55-.17-.41-.34-.35-.47-.36-.12-.01-.26-.01-.4-.01-.14 0-.35.05-.53.25-.18.2-.7.69-.7 1.69 0 1 .72 1.97.82 2.11.1.14 1.41 2.15 3.42 3.02 2.01.87 2.01.58 2.37.55.36-.03 1.2-.49 1.37-.96.17-.47.17-.87.12-.96-.05-.09-.18-.15-.38-.25zM16 3C9.38 3 4 8.38 4 15c0 2.11.55 4.08 1.52 5.8L4 29l8.36-1.49A11.95 11.95 0 0 0 16 27c6.62 0 12-5.38 12-12S22.62 3 16 3z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M4 4h16v16H4z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  );
}
function MapPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-3.5 h-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 21s8-4.5 8-11a8 8 0 1 0-16 0c0 6.5 8 11 8 11z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
