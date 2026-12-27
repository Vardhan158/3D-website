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
      className="relative z-10 w-full flex flex-col m-0 p-0 bg-white box-border"
      aria-label="Hire Train Deploy Model"
    >
      {/* 1. Existing Standalone Banner */}
      <div className="flex items-center justify-center w-full bg-white box-border px-[4vw] py-4 m-0 max-sm:px-[16px] max-sm:py-3">
        <div className="flex items-center justify-center flex-nowrap whitespace-nowrap gap-[clamp(12px,2.2vw,28px)] text-center max-sm:gap-[8px]">
          <span className="text-[#0b3470] font-['Poppins',Arial,sans-serif] text-[clamp(18px,2.4vw,32px)] font-bold tracking-[0.12em] uppercase leading-none whitespace-nowrap inline-block animate-[word-pulse_3.2s_ease-in-out_infinite] [animation-delay:calc(var(--i,0)*0.4s)] transition-all duration-250 cursor-default hover:-translate-y-[3px] hover:scale-[1.06] hover:drop-shadow-[0_4px_14px_rgba(11,52,112,0.25)] max-sm:text-[clamp(14px,4.5vw,20px)]" style={{ "--i": 0 }}>
            HIRE
          </span>
          <span
            className="text-[#70b62c] font-['Poppins',Arial,sans-serif] text-[clamp(20px,2.6vw,36px)] font-bold leading-none select-none whitespace-nowrap inline-block animate-[dot-glow_3.2s_ease-in-out_infinite] [animation-delay:calc(var(--i,0)*0.4s)] transition-all duration-250 hover:scale-[1.25] hover:rotate-90 hover:drop-shadow-[0_0_8px_rgba(112,182,44,0.7)] max-sm:text-[clamp(15px,4.8vw,22px)]"
            aria-hidden="true"
            style={{ "--i": 1 }}
          >
            •
          </span>
          <span className="text-[#0b3470] font-['Poppins',Arial,sans-serif] text-[clamp(18px,2.4vw,32px)] font-bold tracking-[0.12em] uppercase leading-none whitespace-nowrap inline-block animate-[word-pulse_3.2s_ease-in-out_infinite] [animation-delay:calc(var(--i,0)*0.4s)] transition-all duration-250 cursor-default hover:-translate-y-[3px] hover:scale-[1.06] hover:drop-shadow-[0_4px_14px_rgba(11,52,112,0.25)] max-sm:text-[clamp(14px,4.5vw,20px)]" style={{ "--i": 2 }}>
            TRAIN
          </span>
          <span
            className="text-[#70b62c] font-['Poppins',Arial,sans-serif] text-[clamp(20px,2.6vw,36px)] font-bold leading-none select-none whitespace-nowrap inline-block animate-[dot-glow_3.2s_ease-in-out_infinite] [animation-delay:calc(var(--i,0)*0.4s)] transition-all duration-250 hover:scale-[1.25] hover:rotate-90 hover:drop-shadow-[0_0_8px_rgba(112,182,44,0.7)] max-sm:text-[clamp(15px,4.8vw,22px)]"
            aria-hidden="true"
            style={{ "--i": 3 }}
          >
            •
          </span>
          <span className="text-[#0b3470] font-['Poppins',Arial,sans-serif] text-[clamp(18px,2.4vw,32px)] font-bold tracking-[0.12em] uppercase leading-none whitespace-nowrap inline-block animate-[word-pulse_3.2s_ease-in-out_infinite] [animation-delay:calc(var(--i,0)*0.4s)] transition-all duration-250 cursor-default hover:-translate-y-[3px] hover:scale-[1.06] hover:drop-shadow-[0_4px_14px_rgba(11,52,112,0.25)] max-sm:text-[clamp(14px,4.5vw,20px)]" style={{ "--i": 4 }}>
            DEPLOY
          </span>
        </div>
      </div>

      {/* 2. Redesigned Panoramic IT Corporate Tech Park Section */}
      <div className="relative w-full min-h-[600px] flex flex-col items-center justify-center m-0 p-[60px_4vw] box-border overflow-hidden" ref={containerRef}>
        <img
          className="absolute inset-0 w-full h-full object-cover object-center z-[1]"
          src="/images/tech-park-panoramic-corporate.webp"
          alt="Modern glass corporate IT tech park campus in bright natural daylight"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-[#0b2450]/[0.78] z-[2] pointer-events-none" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-10 sm:h-14 bg-[linear-gradient(to_bottom,white,rgba(231,240,252,0.55)_40%,transparent)]"
        />

        <div className="relative z-[5] w-full max-w-[1100px] mx-auto flex flex-col items-center text-center">
          <h2 className="text-white font-['Poppins',Arial,sans-serif] text-[clamp(32px,4.2vw,56px)] font-extrabold leading-[1.15] text-center m-0 mb-[16px] tracking-[-0.02em]">
            Hire Smarter. Train Better.
            <br />
            <span className="text-[#70bf44]">
              Deploy Faster.
            </span>
          </h2>
          <p className="text-white/90 font-['Poppins',Arial,sans-serif] text-[clamp(14px,1.25vw,18px)] font-normal max-w-[720px] mx-auto mb-[38px] leading-[1.5]">
            Kaizentrix builds the engineers your projects need — and delivers
            them ready.
          </p>

          <div className="bg-white rounded-[16px] shadow-[0_16px_40px_rgba(11,36,80,0.28)] flex flex-col lg:flex-row items-stretch w-full max-w-[1020px] mx-auto mb-[36px] overflow-hidden max-lg:rounded-[16px]">
            <div className="flex-1 grid grid-cols-[2.65em_126px] items-center justify-center gap-3 py-4 lg:py-[22px] text-[clamp(28px,3vw,42px)]">
              <div className="text-[#0b2450] font-['Poppins',Arial,sans-serif] text-right tabular-nums font-extrabold leading-none tracking-[-0.02em] whitespace-nowrap">
                <CountUpNumber
                  target={200}
                  suffix="+"
                  duration={1500}
                  delay={0}
                  startAnimate={startAnimate}
                />
              </div>
              <div className="flex flex-col text-left gap-1">
                <span className="text-[#70bf44] font-['Poppins',Arial,sans-serif] text-[11px] font-bold tracking-[0.08em] uppercase leading-none">HIRE</span>
                <span className="text-[#334155] font-['Poppins',Arial,sans-serif] text-[12px] font-medium leading-[1.25] whitespace-nowrap">candidates / month</span>
              </div>
            </div>

            <div className="w-[1px] lg:w-[1px] max-lg:w-full max-lg:h-[1px] bg-[#e2e8f0] shrink-0 my-[12px] max-lg:my-0" aria-hidden="true" />

            <div className="flex-1 grid grid-cols-[2.65em_126px] items-center justify-center gap-3 py-4 lg:py-[22px] text-[clamp(28px,3vw,42px)]">
              <div className="text-[#0b2450] font-['Poppins',Arial,sans-serif] text-right tabular-nums font-extrabold leading-none tracking-[-0.02em] whitespace-nowrap">
                <CountUpNumber
                  target={4}
                  suffix=""
                  duration={1500}
                  delay={300}
                  startAnimate={startAnimate}
                />
              </div>
              <div className="flex flex-col text-left gap-1">
                <span className="text-[#70bf44] font-['Poppins',Arial,sans-serif] text-[11px] font-bold tracking-[0.08em] uppercase leading-none">TRAIN</span>
                <span className="text-[#334155] font-['Poppins',Arial,sans-serif] text-[12px] font-medium leading-[1.25] whitespace-nowrap">industry streams</span>
              </div>
            </div>

            <div className="w-[1px] lg:w-[1px] max-lg:w-full max-lg:h-[1px] bg-[#e2e8f0] shrink-0 my-[12px] max-lg:my-0" aria-hidden="true" />

            <div className="flex-1 grid grid-cols-[2.65em_126px] items-center justify-center gap-3 py-4 lg:py-[22px] text-[clamp(28px,3vw,42px)]">
              <div className="text-[#0b2450] font-['Poppins',Arial,sans-serif] text-right tabular-nums font-extrabold leading-none tracking-[-0.02em] whitespace-nowrap">
                <CountUpNumber
                  target={900}
                  suffix="+"
                  duration={1500}
                  delay={600}
                  startAnimate={startAnimate}
                />
              </div>
              <div className="flex flex-col text-left gap-1">
                <span className="text-[#70bf44] font-['Poppins',Arial,sans-serif] text-[11px] font-bold tracking-[0.08em] uppercase leading-none">DEPLOY</span>
                <span className="text-[#334155] font-['Poppins',Arial,sans-serif] text-[12px] font-medium leading-[1.25] whitespace-nowrap">client companies</span>
              </div>
            </div>

            <button
              type="button"
              className="flex-none min-w-[190px] w-full max-w-none lg:w-auto bg-[#32752b] hover:bg-[#265c21] text-white font-['Poppins',Arial,sans-serif] text-[16px] font-bold flex items-center justify-center gap-[8px] border-0 cursor-pointer px-[28px] py-[16px] lg:py-0 transition-all duration-200 no-underline"
              onClick={() => setContactOpen && setContactOpen(true)}
            >
              Hire talent <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-[18px] flex-wrap">
            <span className="text-white/75 font-['Poppins',Arial,sans-serif] text-[12px] font-bold tracking-[0.14em] uppercase">
              OUR GROUP OF COMPANIES
            </span>
            <div className="flex items-center gap-[14px] text-white font-['Poppins',Arial,sans-serif] text-[19px] font-extrabold tracking-[0.025em] drop-shadow-[0_2px_5px_rgba(0,0,0,0.3)]">
              <span className="trusted-logo">InfyStrat</span>
              <span className="text-[#70bf44] text-[12px]">•</span>
              <span className="trusted-logo">StratNex</span>
              <span className="text-[#70bf44] text-[12px]">•</span>
              <span className="trusted-logo">GTV Power</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
