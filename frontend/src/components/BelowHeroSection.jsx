import React, { useEffect, useRef, useState } from "react";

function CountUpNumber({ target, suffix = "", duration = 1500, delay = 0, startAnimate }) {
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

export function BelowHeroSection() {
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
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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
      <div className="below-hero-panoramic" ref={containerRef}>
        <img
          className="below-hero-panoramic__image"
          src="/images/tech-park-panoramic-corporate.webp"
          alt="Modern glass corporate IT tech park campus in bright natural daylight"
          loading="lazy"
          decoding="async"
        />
        <div className="below-hero-stats">
          <div className="stat-card" style={{ "--i": 0 }}>
            <div className="stat-card__accent" />
            <div className="stat-card__body">
              <span className="stat-card__number">
                <CountUpNumber target={200} suffix="+" duration={1500} delay={0} startAnimate={startAnimate} />
              </span>
              <span className="stat-card__label">Candidates we hire every month</span>
            </div>
          </div>

          <div className="stat-card" style={{ "--i": 1 }}>
            <div className="stat-card__accent" />
            <div className="stat-card__body">
              <span className="stat-card__number">
                <CountUpNumber target={4} suffix="" duration={1500} delay={300} startAnimate={startAnimate} />
              </span>
              <span className="stat-card__label">Streams we train in</span>
            </div>
          </div>

          <div className="stat-card" style={{ "--i": 2 }}>
            <div className="stat-card__accent" />
            <div className="stat-card__body">
              <span className="stat-card__number">
                <CountUpNumber target={900} suffix="+" duration={1500} delay={600} startAnimate={startAnimate} />
              </span>
              <span className="stat-card__label">Clients we deploy to</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
