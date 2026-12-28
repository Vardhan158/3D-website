import { useRef } from "react";
import { globalPresence } from "../content/global";

const watermark = "KAIZENTRIX GLOBAL SOLUTIONS";
const year = new Date().getFullYear();

const channels = [
  ["Website", "https://www.kaizentrixglobal.com/"],
  ["LinkedIn", "https://www.linkedin.com/company/kaizentrix-global-solutions-pvt-ltd/"],
  ["Instagram", "https://www.instagram.com/kaizentrix_global_solutions?utm_source=qr"],
  ["Location", "https://maps.app.goo.gl/ofG2SV8T3tu3EQze7"],
];

function Watermark() {
  const glow = useRef(null);
  function track(event) {
    const box = event.currentTarget.getBoundingClientRect();
    glow.current.setAttribute("cx", (event.clientX - box.left) * 1200 / box.width);
    glow.current.setAttribute("cy", (event.clientY - box.top) * 120 / box.height);
  }

  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"
      className="group my-7 h-[clamp(36px,10vw,160px)] w-full select-none"
      onPointerEnter={track} onPointerMove={track}>
      <defs>
        <text id="kgs-wordmark" x="600" y="89" textAnchor="middle" textLength="1160"
          lengthAdjust="spacingAndGlyphs" fontSize="86" fill="none" strokeWidth="1.5">
          {watermark}
        </text>
        <linearGradient id="kgs-sweep" gradientUnits="userSpaceOnUse" x1="-180" x2="180">
          <stop stopColor="#94daff" stopOpacity="0" />
          <stop offset=".5" stopColor="#d0edff" stopOpacity=".8" />
          <stop offset="1" stopColor="#94daff" stopOpacity="0" />
          <animateTransform attributeName="gradientTransform" type="translate"
            values="-180 0;1380 0;-180 0" dur="12s" repeatCount="indefinite" />
        </linearGradient>
        <radialGradient ref={glow} id="kgs-pointer" gradientUnits="userSpaceOnUse" r="185">
          <stop stopColor="white" />
          <stop offset=".45" stopColor="#acdf67" />
          <stop offset="1" stopColor="#87d7ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <use href="#kgs-wordmark" stroke="#9bc8ff" className="opacity-20 motion-reduce:opacity-60" />
      <use href="#kgs-wordmark" stroke="url(#kgs-sweep)" className="transition-opacity group-hover:opacity-0 motion-reduce:hidden" />
      <use href="#kgs-wordmark" stroke="url(#kgs-pointer)" className="opacity-0 transition-opacity group-hover:opacity-100" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative grow bg-[#03172e] px-[4vw] pt-12 pb-[112px] text-sm leading-7 text-white">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 md:grid-cols-3 [&_a:hover]:underline">
          <div>
            <a href="/"><img className="mb-4 w-32 rounded-lg bg-white" src="/images/logo-kgs-transparent.png" alt="KGS home" /></a>
            <div>Kaizentrix Global Solutions</div>
            <a href="https://skillmeter.kaizentrixglobal.com" className="text-[#acdf67]">Student Portal ↗</a>
          </div>
          <nav aria-label="Stream resources" className="flex flex-col items-start gap-2">
            <h2 className="uppercase text-[#acdf67]">Stream resources</h2>
            <a href="/programs/">Streams</a>
            <a href="/programs/?program=deployment">15 days to project deployment ↗</a>
            <a href="/programs/?program=techtalk">KGS TechTalk Friday ↗</a>
          </nav>
          <address className="flex flex-col gap-2 not-italic">
            <h2 className="text-[#acdf67] uppercase">Contact KGS</h2>
            <a href={globalPresence.mapUrl}>{globalPresence.address}</a>
            <a href="tel:+919187980031">Mobile: +91 91879 80031</a>
            <a href="tel:+918023143355">Landline: 080-23143355</a>
            <a href={channels[0][1]}>www.kaizentrixglobal.com</a>
            <a className="wrap-anywhere" href="mailto:enquiry@kaizentrixglobal.com">enquiry@kaizentrixglobal.com</a>
          </address>
        </div>
        <div className="mt-8 grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-2">
          <section>
            <h2 className="mb-3 uppercase text-[#acdf67]">Our global presence</h2>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-blue-50">
              {["India", ...globalPresence.regions].map(region => (
                <span key={region} className="whitespace-nowrap">{region}</span>
              ))}
            </div>
          </section>
          <nav aria-label="KGS links and QR codes" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {channels.map(([label, url]) => (
              <a key={label} href={url} className="group flex flex-col items-center gap-2 text-white">
                <img
                  src={`/images/kgs-qr-${label.toLowerCase()}.png`}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full max-w-32 rounded-lg bg-white object-contain p-2"
                />
                <span className="group-hover:underline">{label}</span>
              </a>
            ))}
          </nav>
        </div>
        <Watermark />
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/15 pt-5 text-xs text-blue-100">
          <span>© {year} Kaizentrix Global Solutions</span>
          <span>Continuous Innovation, Global Impact</span>
        </div>
      </div>
    </footer>
  );
}
