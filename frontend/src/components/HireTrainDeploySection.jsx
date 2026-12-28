import React from "react";

export function HireTrainDeploySection({ autoplayActive }) {
  return (
    <section
      className="hire-scene relative h-[220vh] bg-[#102958]"
      id="hire-train-deploy"
      aria-label="Checkpoint 2: Interview, Hire, Train and Deploy"
    >
      <div className="absolute inset-0 isolate overflow-hidden bg-[#f3f0e4] [container-type:size] hire-scene__stage">
        {/* Scale the photo and roadmap together in the same 1672 x 941 frame. */}
        <div className="absolute left-1/2 top-[12%] [@media(max-aspect-ratio:3/2)]:left-[max(50%,calc(100%-42.64cqh))] [@media(max-aspect-ratio:3/2)]:-translate-x-[76%] [@media(max-aspect-ratio:1/1)]:max-w-[275cqw] [@media(max-aspect-ratio:1/1)]:top-0 [@media(max-aspect-ratio:1/1)]:translate-y-0 [@media(max-aspect-ratio:1/1)]:[mask-image:linear-gradient(black_85%,transparent)] aspect-[1672/941] w-[max(100cqw,calc(100cqh*1672/941))] -translate-x-1/2 -translate-y-[12%]">
          <img
            className="hire-scene__fallback absolute inset-0 w-full h-full z-0 object-cover object-center transition-opacity duration-350 ease-in-out"
            src="/images/hire-train-deploy-interview-corporate.webp"
            alt="A graduate and recruiter smile across a desk in a bright interview room."
          />
          <div className="hire-scene__wash absolute inset-0 w-full h-full z-[2] pointer-events-none bg-[linear-gradient(90deg,rgba(255,253,245,0.15),transparent_58%),linear-gradient(0deg,rgba(8,36,92,0.15),transparent_23%)]" />

          <div
            className="roadmap-layer pointer-events-none absolute inset-0 z-[3] [container-type:inline-size]"
            data-playing={autoplayActive}
            aria-label="Interview, hire, train and deploy journey"
          >
            <svg className="absolute inset-0 size-full" viewBox="0 0 1672 941" aria-hidden="true">
              <image
                href="/images/logo-kgs-transparent.png"
                width="96"
                height="64"
                transform="translate(988 162) skewY(-6)"
              />
              <g transform="translate(1132 491) rotate(1) skewX(16)">
                <circle r="18" fill="#fff" fillOpacity=".95" />
                <svg x="-21" y="-11" width="42" height="21" overflow="hidden">
                  <image
                    href="/images/logo-kgs-transparent.png"
                    width="42"
                    height="28"
                  />
                </svg>
              </g>
            </svg>
            <svg
              className="roadmap-route"
              viewBox="0 0 1672 941"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="hire-road"
                  pathLength="1000"
                  d="M1070 347 C1140 324 1257 313 1257 293 C1257 284 1234 282 1205 277 C1175 270 1164 262 1195 251 C1220 240 1286 228 1334 220 C1392 213 1455 205 1455 194 C1455 181 1390 182 1390 175 C1390 169 1426 163 1456 163"
                />
                <mask
                  id="hire-road-pins"
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="1672"
                  height="941"
                >
                  <rect width="1672" height="941" fill="white" />
                  <ellipse cx="1070" cy="349" rx="32" ry="11" />
                  <ellipse cx="1206" cy="280" rx="28" ry="9" />
                  <path d="M1173 225a27 27 0 1 1 54 0q0 12-12 26l-10 27-16-27q-16-12-16-26" />
                  <ellipse cx="1334" cy="215" rx="22" ry="6" />
                  <ellipse cx="1456" cy="163" rx="6" ry="6" />
                </mask>
              </defs>
              <g mask="url(#hire-road-pins)">
                <use href="#hire-road" className="roadmap-trail" />
                <use href="#hire-road" className="roadmap-light" />
              </g>
            </svg>
            <div className="roadmap-step roadmap-step--interview absolute -translate-x-1/2 -translate-y-full p-[0.3cqw_0.48cqw] rounded-[0.3cqw] bg-white shadow-[0_2px_6px_rgba(8,36,92,0.2)] text-[#08245c] text-[0.78cqw] font-[650] leading-[1.2] text-center whitespace-nowrap left-[63.94%] top-[25.95%]">
              <span>Interview</span>
            </div>
            <div className="roadmap-step roadmap-step--hired absolute -translate-x-1/2 -translate-y-full p-[0.3cqw_0.48cqw] rounded-[0.3cqw] bg-white shadow-[0_2px_6px_rgba(8,36,92,0.2)] text-[#08245c] text-[0.78cqw] font-[650] leading-[1.2] text-center whitespace-nowrap left-[71.77%] top-[20.55%]">
              <span>Hire</span>
            </div>
            <div className="roadmap-step roadmap-step--training absolute -translate-x-1/2 -translate-y-full p-[0.3cqw_0.48cqw] rounded-[0.3cqw] bg-white shadow-[0_2px_6px_rgba(8,36,92,0.2)] text-[#08245c] text-[0.78cqw] font-[650] leading-[1.2] text-center whitespace-nowrap left-[79.72%] top-[15.25%]">
              <span>Train</span>
            </div>
            <div className="roadmap-step roadmap-step--projects absolute -translate-x-1/2 translate-y-0 p-[0.3cqw_0.48cqw] rounded-[0.3cqw] bg-[#00784c] shadow-[0_2px_6px_rgba(8,36,92,0.2)] text-white text-[0.78cqw] font-bold leading-[1.2] text-center w-[8.6cqw] whitespace-normal [text-wrap:balance] left-[87.05%] top-[19.3%]">
              <span>Deploy</span>
              {Array.from({ length: 24 }, (_, i) => (
                <i
                  key={i}
                  aria-hidden="true"
                  className="deploy-confetti"
                  style={{
                    "--angle": `${i * 15}deg`,
                    "--distance": `${4.8 + (i % 5) * 0.65}cqw`,
                    backgroundColor: ["#ffbf24", "#00875a", "#1677ff", "#ff527b"][i % 4],
                  }}
                />
              ))}
            </div>
            <div
              className="roadmap-step roadmap-step--complete absolute -translate-x-1/2 -translate-y-1/2 grid place-items-center w-[1.86cqw] aspect-square p-0 rounded-full bg-[#25796e] text-white left-[87.05%] top-[13.6%]"
              aria-label="Journey complete"
            >
              <svg viewBox="0 0 20 20" width="75%" aria-hidden="true">
                <path
                  d="M3 10l5 5L17 5"
                  pathLength="1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
