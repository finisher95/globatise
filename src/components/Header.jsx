// src/components/Header.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'dest' | 'res' | null
  const sheetRef = useRef(null);
  const firstFocusableRef = useRef(null);
  const lastFocusableRef = useRef(null);
  const { pathname } = useLocation();

  // Close mobile and dropdowns on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Close dropdowns on outside click (desktop)
  useEffect(() => {
    function handleClick(e) {
      const menuButtons = document.querySelectorAll("[data-menu-button]");
      const menus = document.querySelectorAll("[data-menu]");
      const clickedMenuBtn = Array.from(menuButtons).some((el) => el.contains(e.target));
      const clickedMenu = Array.from(menus).some((el) => el.contains(e.target));
      if (!clickedMenuBtn && !clickedMenu) setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Focus trap for mobile sheet
  useEffect(() => {
    if (!mobileOpen) return;
    const focusables = sheetRef.current?.querySelectorAll(
      'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );
    if (focusables && focusables.length > 0) {
      firstFocusableRef.current = focusables[0];
      lastFocusableRef.current = focusables[focusables.length - 1];
      firstFocusableRef.current.focus();
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setMobileOpen(false);
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        if (e.shiftKey && document.activeElement === firstFocusableRef.current) {
          e.preventDefault();
          lastFocusableRef.current.focus();
        } else if (!e.shiftKey && document.activeElement === lastFocusableRef.current) {
          e.preventDefault();
          firstFocusableRef.current.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Keyboard support for dropdown triggers
  function toggleMenu(id) {
    setOpenMenu((prev) => (prev === id ? null : id));
  }
  function handleMenuKeyDown(e, id) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleMenu(id);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpenMenu(id);
      // focus first item
      requestAnimationFrame(() => {
        const first = document.querySelector(`#menu-${id} [role="menuitem"]`);
        first?.focus();
      });
    } else if (e.key === "Escape") {
      setOpenMenu(null);
    }
  }
  function handleMenuListKeyDown(e, id) {
    const items = Array.from(document.querySelectorAll(`#menu-${id} [role="menuitem"]`));
    const i = items.indexOf(document.activeElement);
    if (e.key === "Escape") {
      setOpenMenu(null);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = items[(i + 1) % items.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = items[(i - 1 + items.length) % items.length];
      prev?.focus();
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo / Brand - replace src with your actual logo */}
{/* Logo / Brand - replace src with your actual logo */}
<Link to="/" className="inline-flex items-center gap-3">
  <img
    src="/images/logo/globatise.png"
    alt="Globatise"
    className="h-12 md:h-14 w-auto object-contain"
    loading="eager"
  />
  <div className="hidden md:flex flex-col leading-tight">
    <span className="text-base md:text-lg font-extrabold text-slate-900">Globatise</span>
  </div>
</Link>


        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          {/* Destinations dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("dest")}
            onMouseLeave={() => setOpenMenu((v) => (v === "dest" ? null : v))}
          >
            <button
              type="button"
              data-menu-button
              aria-haspopup="menu"
              aria-expanded={openMenu === "dest"}
              aria-controls="menu-dest"
              onClick={() => toggleMenu("dest")}
              onKeyDown={(e) => handleMenuKeyDown(e, "dest")}
              className="inline-flex items-center gap-1 hover:text-slate-900"
            >
              Destinations
              <ChevronDown className={`w-4 h-4 transition ${openMenu === "dest" ? "rotate-180" : ""}`} />
            </button>

            <span className="pointer-events-none absolute left-0 right-0 top-full h-2"></span>

            <Menu
              id="dest"
              open={openMenu === "dest"}
              onKeyDown={(e) => handleMenuListKeyDown(e, "dest")}
              onMouseEnter={() => setOpenMenu("dest")}
              onMouseLeave={() => setOpenMenu((v) => (v === "dest" ? null : v))}
              items={[
                { to: "/destinations/usa", label: "USA", icon: <Flag src="/images/flags/usa.png" alt="USA" /> },
                { to: "/destinations/uk", label: "UK", icon: <Flag src="/images/flags/uk.png" alt="UK" /> },
                { to: "/destinations/canada", label: "Canada", icon: <Flag src="/images/flags/canada.png" alt="Canada" /> },
                { to: "/destinations/australia", label: "Australia", icon: <Flag src="/images/flags/australia.png" alt="Australia" /> },
                { to: "/destinations/europe", label: "Europe", icon: <Flag src="/images/flags/europe.png" alt="Europe" /> },
                { to: "/destinations/new-zealand", label: "New Zealand", icon: <Flag src="/images/flags/new-zealand.png" alt="New Zealand" /> },
                { to: "/destinations/sea-middle-east", label: "SEA & Middle East", icon: <Flag src="/images/flags/sea-me.png" alt="SEA & ME" /> },
                { to: "/destinations/germany", label: "Germany", icon: <Flag src="/images/flags/germany.png" alt="Germany" /> },
              ]}
              onClose={() => setOpenMenu(null)}
            />
          </div>

          {/* Resources dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("res")}
            onMouseLeave={() => setOpenMenu((v) => (v === "res" ? null : v))}
          >
            <button
              type="button"
              data-menu-button
              aria-haspopup="menu"
              aria-expanded={openMenu === "res"}
              aria-controls="menu-res"
              onClick={() => toggleMenu("res")}
              onKeyDown={(e) => handleMenuKeyDown(e, "res")}
              className="inline-flex items-center gap-1 hover:text-slate-900"
            >
              Resources
              <ChevronDown className={`w-4 h-4 transition ${openMenu === "res" ? "rotate-180" : ""}`} />
            </button>

            <span className="pointer-events-none absolute left-0 right-0 top-full h-2"></span>

            <Menu
              id="res"
              open={openMenu === "res"}
              onKeyDown={(e) => handleMenuListKeyDown(e, "res")}
              onMouseEnter={() => setOpenMenu("res")}
              onMouseLeave={() => setOpenMenu((v) => (v === "res" ? null : v))}
              items={[
                { to: "/resources", label: "All Guides", icon: <BookOpen className="w-4 h-4" /> },
                { to: "/resources/how-to-write-sop", label: "SOP Writing", icon: <ScrollIcon className="w-4 h-4" /> },
                { to: "/resources/ielts-tips", label: "IELTS Tips", icon: <ChatIcon className="w-4 h-4" /> },
                { to: "/resources/visa-checklist", label: "Visa Checklist", icon: <ShieldIcon className="w-4 h-4" /> },
              ]}
              onClose={() => setOpenMenu(null)}
            />
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `ml-2 inline-block rounded-lg bg-sky-600 text-white px-4 py-2 shadow-sm hover:bg-sky-700 transition ${
                isActive ? "ring-2 ring-offset-1 ring-sky-700" : ""
              }`
            }
          >
            Book Consultation
          </NavLink>
        </nav>

        {/* Mobile: hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white"
          aria-label="Open menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          <Hamburger />
        </button>
      </div>

      {/* Mobile sheet (full-screen sheet anchored from top) */}
      <div
        className={`md:hidden fixed inset-x-0 top-[56px] z-40 transition-transform ${
          mobileOpen ? "translate-y-0" : "-translate-y-2 pointer-events-none opacity-0"
        }`}
        style={{ paddingBottom: "env(safe-area-inset-bottom, 16px)" }}
        aria-hidden={!mobileOpen}
      >
        {/* backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
          onClick={() => setMobileOpen(false)}
        />

        {/* sheet */}
        <aside
          ref={sheetRef}
          className={`absolute right-0 top-0 h-full w-[86%] max-w-sm bg-white shadow-xl transform transition-transform ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="px-4 py-3 flex items-center justify-between border-b">
            <Link to="/" className="inline-flex items-center gap-2" onClick={() => setMobileOpen(false)}>
              <img src="/images/logo/globatise-logo.png" alt="Globatise" className="h-8 w-auto object-contain" />
              <span className="text-lg font-bold text-slate-900">Globatise</span>
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-slate-100"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="px-4 py-4 space-y-1 text-slate-700">
            {/* Destinations group */}
            <p className="px-2 text-xs uppercase tracking-wider text-slate-400">Destinations</p>
            <MobileLink to="/destinations/usa" label="USA" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/usa.png" alt="USA" />} />
            <MobileLink to="/destinations/uk" label="UK" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/uk.png" alt="UK" />} />
            <MobileLink to="/destinations/canada" label="Canada" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/canada.png" alt="Canada" />} />
            <MobileLink to="/destinations/australia" label="Australia" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/australia.png" alt="Australia" />} />
            <MobileLink to="/destinations/europe" label="Europe" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/europe.png" alt="Europe" />} />
            <MobileLink to="/destinations/new-zealand" label="New Zealand" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/new-zealand.png" alt="New Zealand" />} />
            <MobileLink to="/destinations/sea-middle-east" label="SEA & Middle East" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/sea-me.png" alt="SEA & ME" />} />
            <MobileLink to="/destinations/germany" label="Germany" onClick={() => setMobileOpen(false)} icon={<Flag src="/images/flags/germany.png" alt="Germany" />} />

            {/* Resources group */}
            <p className="mt-4 px-2 text-xs uppercase tracking-wider text-slate-400">Resources</p>
            <MobileLink to="/resources" label="All Guides" onClick={() => setMobileOpen(false)} icon={<BookOpen className="w-4 h-4" />} />
            <MobileLink to="/resources/how-to-write-sop" label="SOP Writing" onClick={() => setMobileOpen(false)} icon={<ScrollIcon className="w-4 h-4" />} />
            <MobileLink to="/resources/ielts-tips" label="IELTS Tips" onClick={() => setMobileOpen(false)} icon={<ChatIcon className="w-4 h-4" />} />
            <MobileLink to="/resources/visa-checklist" label="Visa Checklist" onClick={() => setMobileOpen(false)} icon={<ShieldIcon className="w-4 h-4" />} />

            <div className="pt-4">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 text-white px-4 py-2 font-semibold hover:bg-sky-700"
              >
                Book Consultation
              </Link>
            </div>
          </nav>
        </aside>
      </div>
    </header>
  );
}

/* ---------- tiny helpers ---------- */

function Menu({ id, open, items, onKeyDown, onClose, onMouseEnter, onMouseLeave }) {
  return (
    <div
      id={`menu-${id}`}
      data-menu
      role="menu"
      aria-hidden={!open}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute left-0 mt-1 w-56 rounded-xl border bg-white shadow-lg ring-1 ring-black/5 focus:outline-none
        transition ${open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"}`}
      onKeyDown={onKeyDown}
    >
      <ul className="py-2">
        {items.map((it) => (
          <li key={it.to}>
            <NavLink
              to={it.to}
              role="menuitem"
              tabIndex={open ? 0 : -1}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 text-sm hover:bg-slate-50 ${
                  isActive ? "text-slate-900 font-semibold" : "text-slate-700"
                }`
              }
              onClick={onClose}
            >
              {it.icon}
              <span>{it.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileLink({ to, label, onClick, icon }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-lg px-3 py-2 ${isActive ? "bg-slate-100 text-slate-900" : "hover:bg-slate-50"}`
      }
      onClick={onClick}
    >
      {icon}
      <span>{label}</span>
    </NavLink>
  );
}

/* icons */
function ChevronDown({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
function Hamburger() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}
function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  );
}
function BookOpen({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M2 4h8v16H2zM14 4h8v16h-8z" />
      <path d="M10 4h4M10 20h4" />
    </svg>
  );
}
function ScrollIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M8 3h10a3 3 0 0 1 0 6H7a4 4 0 1 0 0 8h12" />
      <path d="M9 7h8M7 17h12" />
    </svg>
  );
}
function ChatIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
    </svg>
  );
}
function ShieldIcon({ className = "w-5 h-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function Flag({ src, alt }) {
  return <img src={src} alt={alt} className="h-4 w-6 rounded-sm object-cover" />;
}
