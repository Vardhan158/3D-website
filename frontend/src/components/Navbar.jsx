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
      className="site-bar"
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
      <span className="site-brand">
        <img src="/images/logo-kgs-transparent.png" alt="KGS" />
      </span>
      <button
        className="site-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-links"
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav id="site-links" aria-label="Primary" data-open={menuOpen}>
        {navLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </nav>
      <div className="site-actions">
        <span className="site-contact" onClick={() => setContactOpen(true)}>
          Contact us
        </span>
        <a
          className="site-portal"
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
