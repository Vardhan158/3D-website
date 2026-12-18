import React from "react";

export function BelowHeroSection() {
  return (
    <section className="below-hero-section" aria-label="Hire Train Deploy Model">
      <div className="below-hero-banner">
        <div className="below-hero-banner__content">
          <span className="below-hero-banner__text" style={{ "--i": 0 }}>
            HIRE
          </span>
          <span className="below-hero-banner__dot" aria-hidden="true" style={{ "--i": 1 }}>
            •
          </span>
          <span className="below-hero-banner__text" style={{ "--i": 2 }}>
            TRAIN
          </span>
          <span className="below-hero-banner__dot" aria-hidden="true" style={{ "--i": 3 }}>
            •
          </span>
          <span className="below-hero-banner__text" style={{ "--i": 4 }}>
            DEPLOY
          </span>
        </div>
      </div>
      <div className="below-hero-panoramic">
        <img
          className="below-hero-panoramic__image"
          src="/images/tech-park-panoramic-corporate.webp"
          alt="Modern glass corporate IT tech park campus in bright natural daylight"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
