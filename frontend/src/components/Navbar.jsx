import React from "react";
import { Menu, X } from "lucide-react";

const navPaths = {
  HOME: "/",
  STREAMS: "/programs/",
  "ABOUT US": "/about-us/",
  "SUCCESS STORIES": "/success-stories/",
  "NEWS & INSIGHTS": "/news-insights/",
  BLOGS: "/blogs/",
};

const navLabels = Object.keys(navPaths);

export function Navbar({
  menuOpen,
  setMenuOpen,
  activePage = "HOME",
  setContactOpen,
  detailsOpen,
  contactOpen,
}) {
  return (
    <header
      className="fixed inset-x-0 top-0 h-[var(--bar-height)] z-50 flex items-center justify-between px-4 sm:px-6 md:px-[2.5vw] rounded-b-2xl sm:rounded-b-3xl bg-white shadow-[0_1px_12px_rgba(9,41,97,0.08)] transition-all duration-200"
      inert={detailsOpen || contactOpen ? "" : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setMenuOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setMenuOpen(false);
          event.currentTarget.querySelector(".site-toggle")?.focus();
        }
      }}
    >
      {/* Logo on Left Edge */}
      <a href="/" aria-label="Kaizentrix Global Solutions home" className="block min-w-0 w-[min(360px,calc((var(--bar-height)-8px)*6.4))] mr-3 shrink">
        <svg viewBox="0 0 800 124" className="block w-full" aria-hidden="true">
          <svg width="202" height="124" viewBox="98 0 404 240" overflow="hidden">
            <image href="/images/logo-kgs-transparent.png" width="600" height="400" />
          </svg>
          <path d="M221 10V114" stroke="#bdc9d4" strokeWidth="2" />
          <svg x="240" y="12" width="560" height="100" viewBox="19 285 560 100" overflow="hidden">
            <image href="/images/logo-kgs-transparent.png" width="600" height="400" />
          </svg>
        </svg>
      </a>

      {/* Desktop Navigation in the Middle */}
      <nav
        id="site-links"
        aria-label="Primary"
        className="hidden xl:flex items-center justify-center gap-4 min-[1400px]:gap-6 mr-3 h-full shrink-0"
      >
        {navLabels.map((label) => (
          <a
            href={navPaths[label]}
            aria-current={activePage === label ? "page" : undefined}
            key={label}
            className="flex items-center whitespace-nowrap no-underline text-[#102c56] text-[13px] font-medium tracking-[0.02em] aria-[current=page]:border-b-[3px] aria-[current=page]:border-[#65b32e] aria-[current=page]:text-[#0056b3] hover:text-[#0056b3] transition-colors cursor-pointer"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Action Buttons & Mobile Menu Toggle on Right Edge */}
      <div className="flex shrink-0 items-center gap-2.5 sm:gap-3 max-[540px]:gap-1 max-[540px]:[&>a]:px-1.5 max-[540px]:[&>button:first-child]:px-1.5 max-[540px]:[&>a]:text-[10px] max-[540px]:[&>button:first-child]:text-[10px]">
        <button type="button"
          className="text-xs sm:text-[13px] font-semibold text-white bg-[#064c9a] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg cursor-pointer transition-all duration-200 hover:bg-[#08245c] shadow-sm whitespace-nowrap"
          onClick={() => setContactOpen(true)}
        >
          Contact us
        </button>
        <a
          className="text-xs sm:text-[13px] font-semibold text-white bg-[#65b32e] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg no-underline inline-flex items-center gap-1 whitespace-nowrap transition-all duration-200 hover:bg-[#549824] shadow-sm"
          href="https://skillmeter.kaizentrixglobal.com"
          target="_blank"
          rel="noreferrer"
        >
          Student Portal <span aria-hidden="true">↗</span>
        </a>
        <button
          type="button"
          className="site-toggle xl:hidden w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#102c56] flex items-center justify-center border-0 cursor-pointer transition-colors ml-1"
          aria-expanded={menuOpen}
          aria-controls="site-links-mobile"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {menuOpen && (
        <nav
          id="site-links-mobile"
          aria-label="Primary Mobile"
          className="xl:hidden absolute top-full inset-x-0 bg-white/98 backdrop-blur-lg shadow-xl border-t border-slate-100 px-6 py-4 flex flex-col gap-2 animate-fade-in z-50 max-h-[calc(100vh-var(--bar-height))] overflow-y-auto"
        >
          {navLabels.map((label) => (
            <a
              href={navPaths[label]}
              aria-current={activePage === label ? "page" : undefined}
              key={label}
              onClick={() => setMenuOpen(false)}
              className="flex items-center text-[#102c56] text-base font-semibold py-3 border-b border-slate-100 last:border-b-0 cursor-pointer aria-[current=page]:border-b-[3px] aria-[current=page]:border-[#65b32e] aria-[current=page]:text-[#0056b3] hover:text-[#0056b3] transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
