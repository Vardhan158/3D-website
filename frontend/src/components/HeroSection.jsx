import React from "react";
import { SceneEffects, cameraStyle } from "../SceneEffects";

export function HeroSection({
  activeSceneIndex,
  autoplayActive,
  checkpoints,
  heroImage,
}) {
  return (
    <section
      className="journey relative h-[220vh] bg-[#e9f1ee]"
      id="arrival"
      aria-label="Checkpoint 1: Journey Begins"
    >
      <div
        className="journey__stage sticky top-0 w-full h-[100svh] overflow-hidden isolate bg-[#f4f2e7]"
        data-camera=""
        style={cameraStyle(checkpoints[0])}
      >
        <div
          className="journey__entrance absolute inset-0"
          data-playing={autoplayActive}
        >
          <img
            className="absolute inset-0 w-full h-full max-w-none"
            src={heroImage}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            alt="A graduate approaches the glass doors beneath the Kaizentrix Global Solutions Private Limited logo and motto, “Continuous Innovation, Global Impact.”"
          />
          {/* Coordinates follow the fascia in the original photograph. */}
          <svg
            className="absolute inset-0 w-full h-full max-w-none"
            viewBox="0 0 800 450"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="arrival-sign">
                <path d="M425 77 L753 30 L755 97 L425 130 Z" />
              </clipPath>
              <linearGradient id="arrival-light">
                <stop stopColor="white" stopOpacity="0" />
                <stop offset=".45" stopColor="#fff5d8" stopOpacity=".55" />
                <stop offset=".52" stopColor="white" stopOpacity=".96" />
                <stop offset=".59" stopColor="#fff5d8" stopOpacity=".55" />
                <stop offset="1" stopColor="white" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g clipPath="url(#arrival-sign)">
              <rect x="425" y="30" width="330" height="100" fill="#fffef9" />
              {/* Lay out the two parts of the official artwork along the fascia. */}
              <g transform="matrix(1 -.121 .014 1 425 104)">
                <svg
                  x="7"
                  y="-23"
                  width="78"
                  height="46"
                  viewBox="100 0 400 236"
                  overflow="hidden"
                >
                  <image
                    href="/images/logo-kgs-transparent.png"
                    width="600"
                    height="400"
                  />
                </svg>
                <path d="M92 -21 V21" stroke="#c4ccd3" />
                <svg
                  x="100"
                  y="-21"
                  width="219"
                  height="42"
                  viewBox="16 284 568 108"
                  overflow="hidden"
                >
                  <image
                    href="/images/logo-kgs-transparent.png"
                    width="600"
                    height="400"
                  />
                </svg>
              </g>
              <g fill="url(#arrival-light)" pointerEvents="none" opacity=".16">
                <path
                  className="arrival-glint"
                  d="M310 20 H386 L336 135 H260 Z"
                />
              </g>
            </g>
            <path
              className="arrival-trace"
              d="M426 129 L754 96"
              fill="none"
              stroke="#ffdf97"
              strokeWidth="2"
              pathLength="1"
            />
          </svg>
          {activeSceneIndex === 0 && <SceneEffects checkpoint={1} />}
        </div>
        <div className="journey__wash absolute inset-0 w-full h-full max-w-none z-[2] pointer-events-none bg-[linear-gradient(90deg,rgba(255,253,245,0.18)_0%,rgba(255,253,245,0.05)_12%,transparent_20%),linear-gradient(0deg,rgba(8,36,92,0.16),transparent_22%,transparent_78%,rgba(8,36,92,0.1))]" />
      </div>
    </section>
  );
}
