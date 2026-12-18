import React from "react";
import { Menu, X } from "lucide-react";

export function Navbar({
  menuOpen,
  setMenuOpen,
  navLabels,
  setContactOpen,
  detailsOpen,
  contactOpen,
}) {
  return (
    <header
      className="fixed inset-x-0 top-0 h-[var(--bar-height)] z-10 flex items-center justify-between px-[2.5vw] bg-white shadow-[0_1px_8px_rgba(9,41,97,0.07)]"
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
      <span className="block h-[calc(var(--bar-height)-22px)] aspect-[600/240] object-cover object-top">
        <img
          src="/images/logo-kgs-transparent.png"
          alt="KGS"
          className="block h-full aspect-[600/240] object-cover object-top"
        />
      </span>
      <button
        type="button"
        className="site-toggle hidden max-xl:grid max-xl:order-3 max-xl:ml-[12px] font-['Poppins',Arial,sans-serif] text-[clamp(11px,0.8vw,13px)] font-semibold bg-transparent border-0 text-[#102c56] p-0 cursor-pointer"
        aria-expanded={menuOpen}
        aria-controls="site-links"
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav
        id="site-links"
        aria-label="Primary"
        className={`flex gap-[clamp(10px,1vw,20px)] h-full max-xl:hidden max-xl:absolute max-xl:top-full max-xl:inset-x-0 max-xl:h-auto max-xl:max-h-[var(--hero-height)] max-xl:overflow-auto max-xl:bg-white max-xl:shadow-[0_12px_20px_rgba(16,44,86,0.12)] max-xl:px-[4vw] max-xl:py-[8px_16px] max-xl:gap-0 ${
          menuOpen ? "max-xl:grid" : ""
        }`}
      >
        {navLabels.map((label) => (
          <span
            key={label}
            className="flex items-center whitespace-nowrap no-underline text-[#102c56] text-[clamp(11px,0.75vw,13px)] font-medium tracking-[0.02em] max-xl:text-[14px] max-xl:py-[10px]"
          >
            {label}
          </span>
        ))}
      </nav>
      <div className="flex items-center gap-[clamp(6px,0.6vw,12px)] max-xl:ml-auto max-xl:order-2 max-xl:gap-[6px]">
        <span
          className="text-[clamp(11px,0.8vw,13px)] font-semibold text-white bg-[#064c9a] px-[14px] py-[7px] rounded-[6px] cursor-pointer transition-colors duration-200 hover:bg-[#08245c] max-xl:text-[10px] max-xl:px-[9px] max-xl:py-[5px]"
          onClick={() => setContactOpen(true)}
        >
          Contact us
        </span>
        <a
          className="text-[clamp(11px,0.8vw,13px)] font-semibold text-white bg-[#65b32e] px-[14px] py-[7px] rounded-[6px] no-underline inline-flex items-center gap-[4px] whitespace-nowrap transition-colors duration-200 hover:bg-[#549824] max-xl:text-[10px] max-xl:px-[9px] max-xl:py-[5px]"
          href="https://skillmeter.kaizentrixglobal.com"
          target="_blank"
          rel="noreferrer"
        >
          Student Portal <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
