import React, { useEffect, useRef, useState } from "react";

function CountUpNumber({
  target,
  suffix = "",
  duration = 1500,
  delay = 0,
  startAnimate,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimate) return;

    let startTimestamp = null;
    let timer = setTimeout(() => {
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeProgress * target));

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };
      requestAnimationFrame(step);
    }, delay);

    return () => clearTimeout(timer);
  }, [startAnimate, target, duration, delay]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function BelowHeroSection({ setContactOpen }) {
  const containerRef = useRef(null);
  const [startAnimate, setStartAnimate] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStartAnimate(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="below-hero-section"
      aria-label="Hire Train Deploy Model"
    >
      {/* 1. Existing Standalone Banner */}
      <div className="below-hero-banner">
        <div className="below-hero-banner__content">
          <span className="below-hero-banner__text" style={{ "--i": 0 }}>
            HIRE
          </span>
          <span
            className="below-hero-banner__dot"
            aria-hidden="true"
            style={{ "--i": 1 }}
          >
            •
          </span>
          <span className="below-hero-banner__text" style={{ "--i": 2 }}>
            TRAIN
          </span>
          <span
            className="below-hero-banner__dot"
            aria-hidden="true"
            style={{ "--i": 3 }}
          >
            •
          </span>
          <span className="below-hero-banner__text" style={{ "--i": 4 }}>
            DEPLOY
          </span>
        </div>
      </div>

      {/* 2. Redesigned Panoramic IT Corporate Tech Park Section */}
      <div className="below-hero-panoramic" ref={containerRef}>
        <img
          className="below-hero-panoramic__image"
          src="/images/tech-park-panoramic-corporate.webp"
          alt="Modern glass corporate IT tech park campus in bright natural daylight"
          loading="lazy"
          decoding="async"
        />
        <div className="below-hero-panoramic__overlay" aria-hidden="true" />

        <div className="below-hero-panoramic__container">
          <h2 className="panoramic-heading">
            Don't hire for potential.
            <br />
            <span className="panoramic-heading--accent">
              Deploy proven talent.
            </span>
          </h2>
          <p className="panoramic-subtitle">
            Kaizentrix builds the engineers your projects need — and delivers
            them ready.
          </p>

          <div className="panoramic-stats-bar">
            <div className="stats-bar-item">
              <div className="stats-bar-num">
                <CountUpNumber
                  target={200}
                  suffix="+"
                  duration={1500}
                  delay={0}
                  startAnimate={startAnimate}
                />
              </div>
              <div className="stats-bar-info">
                <span className="stats-bar-tag">HIRE</span>
                <span className="stats-bar-desc">candidates / month</span>
              </div>
            </div>

            <div className="stats-bar-divider" aria-hidden="true" />

            <div className="stats-bar-item">
              <div className="stats-bar-num">
                <CountUpNumber
                  target={4}
                  suffix=""
                  duration={1500}
                  delay={300}
                  startAnimate={startAnimate}
                />
              </div>
              <div className="stats-bar-info">
                <span className="stats-bar-tag">TRAIN</span>
                <span className="stats-bar-desc">industry streams</span>
              </div>
            </div>

            <div className="stats-bar-divider" aria-hidden="true" />

            <div className="stats-bar-item">
              <div className="stats-bar-num">
                <CountUpNumber
                  target={900}
                  suffix="+"
                  duration={1500}
                  delay={600}
                  startAnimate={startAnimate}
                />
              </div>
              <div className="stats-bar-info">
                <span className="stats-bar-tag">DEPLOY</span>
                <span className="stats-bar-desc">client companies</span>
              </div>
            </div>

            <button
              type="button"
              className="flex-none min-w-[190px] w-full max-w-none md:w-auto bg-[#70BF44] hover:bg-[#5ea835] text-white font-['Poppins',Arial,sans-serif] text-[16px] font-bold flex items-center justify-center gap-[8px] border-0 cursor-pointer px-[28px] py-[16px] md:py-0 transition-all duration-200 no-underline"
              onClick={() => setContactOpen && setContactOpen(true)}
            >
              Hire talent <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="panoramic-trusted-by">
            <span className="text-white/65 font-['Poppins',Arial,sans-serif] text-[11px] font-bold tracking-[0.14em] uppercase">
              TRUSTED BY
            </span>
            <div className="flex items-center gap-[12px] text-white font-['Poppins',Arial,sans-serif] text-[14px] font-bold tracking-[0.04em]">
              <span className="trusted-logo">InfyStrat</span>
              <span className="trusted-logo-dot">•</span>
              <span className="trusted-logo">StratNex</span>
              <span className="trusted-logo-dot">•</span>
              <span className="trusted-logo">GTV Power</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Deployment Stories Banner */}
      <div className="below-hero-deployment-banner">
        <div className="below-hero-deployment-banner__content">
          <span className="below-hero-deployment-banner__text">
            OUR DEPLOYMENT STORIES
          </span>
        </div>
      </div>
    </section>
  );
}
