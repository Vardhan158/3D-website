import { useEffect, useRef, useState } from "react";
import { ArrowLeft, BrainCircuit, BriefcaseBusiness, Coffee, Database, Rocket, CodeXml, ChevronDown } from "lucide-react";

const symbols = { python: CodeXml, java: Coffee, "ai-ml": BrainCircuit, data: Database, cwdp: BriefcaseBusiness, csap: Rocket };

const backgrounds = {
  csap: "bg-[radial-gradient(ellipse_at_95%_95%,#98471c,transparent_50%),radial-gradient(ellipse_at_0%_10%,#5735b1,transparent_56%),linear-gradient(135deg,#171943,#321946)]",
  cwdp: "bg-[radial-gradient(ellipse_at_100%_95%,#397836,transparent_53%),radial-gradient(ellipse_at_0%_10%,#065cb4,transparent_55%),linear-gradient(135deg,#071a40,#063945)]",
  python: "bg-[radial-gradient(ellipse_at_98%_85%,#916319,transparent_46%),radial-gradient(ellipse_at_0%_20%,#12649e,transparent_60%),linear-gradient(135deg,#081e40,#13264a)]",
  java: "bg-[radial-gradient(ellipse_at_5%_90%,#b14125,transparent_50%),radial-gradient(ellipse_at_100%_5%,#245584,transparent_55%),linear-gradient(145deg,#351931,#171d42)]",
  "ai-ml": "bg-[radial-gradient(ellipse_at_100%_80%,#057b80,transparent_48%),radial-gradient(ellipse_at_0%_15%,#6239ac,transparent_55%),linear-gradient(135deg,#211547,#19193f)]",
  data: "bg-[radial-gradient(ellipse_at_0%_95%,#007771,transparent_54%),radial-gradient(ellipse_at_100%_15%,#154cb0,transparent_58%),linear-gradient(130deg,#082e40,#071d45)]",
};

// Sample the title and symbol once per layout. Scroll only interpolates the points.
function sample(ctx, width, height, step) {
  const pixels = ctx.getImageData(0, 0, width, height).data;
  const points = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const i = (y * width + x) * 4;
      if (pixels[i + 3] > 100 && Math.min(pixels[i], pixels[i+1], pixels[i+2]) < 235)
        points.push([x, y]);
    }
  }
  return points;
}

export default function ProgramHero({ program, title, summary, features, endTitle, children, checkpointId, theme = program?.id }) {
  const [complete, setComplete] = useState(false);
  const section = useRef(null);
  const canvas = useRef(null);
  const icon = useRef(null);
  const Symbol = symbols[program?.id];

  useEffect(() => {
    const panel = section.current;
    const surface = canvas.current;
    const ctx = surface.getContext("2d");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (!ctx) return;
    let stopped = false;
    let frame = 0;
    let particles = [];
    let step = 3;
    let previous = -1;
    const logo = features?.[0][2];
    const image = endTitle ? null : new Image();
    if (image) {
      const source = icon.current.cloneNode(true);
      source.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      source.setAttribute("stroke", "#000");
      image.src = logo ? "/images/" + logo :
        "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(source));
    }

    function paint() {
      frame = 0;
      if (!particles.length || motion.matches) return;
      const bounds = panel.getBoundingClientRect();
      const distance = bounds.height - panel.firstElementChild.offsetHeight;
      const start = parseFloat(getComputedStyle(panel.firstElementChild).top);
      const progress = Math.min(1, Math.max(0, ((start - bounds.top) / distance - .06) / .76));
      if (progress === previous) return;
      if (endTitle && (previous < 0 || (progress === 1) !== (previous === 1))) {
        setComplete(progress === 1);
      }
      previous = progress;
      const t = progress * progress * (3 - 2 * progress);
      const spread = Math.sin(t * Math.PI);
      ctx.clearRect(0, 0, surface.width, surface.height);
      for (const [x,y,u,v,dx,dy,color] of particles) {
        ctx.fillStyle = color;
        ctx.fillRect(x + (u-x)*t + dx*spread, y + (v-y)*t + dy*spread, step*.94, step*.94);
      }
      if (logo && t > .9) {
        const side = Math.min(surface.width, surface.height) * .91;
        ctx.globalAlpha = Math.min(1, (t - .9) * 10);
        ctx.drawImage(image, (surface.width-side)/2, (surface.height-side)/2, side, side);
        ctx.globalAlpha = 1;
      }
    }

    function scroll() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function layout() {
      surface.style.opacity = "0";
      panel.querySelector("h1").style.opacity = "1";
      if (motion.matches) setComplete(true);
      if (motion.matches || (image && !image.naturalWidth) || !surface.clientWidth) return;
      const scale = Math.min(2, 1800 / surface.clientWidth);
      const w = surface.width = Math.round(surface.clientWidth * scale);
      const h = surface.height = Math.round(surface.clientHeight * scale);
      step = w < 1000 ? 2 : 3;
      const lines = surface.clientWidth < 660 ? title.split(" ") : [title];
      const split = Math.ceil(lines.length / 2);
      const rows = lines.length > 1 ? [lines.slice(0, split).join(" "), lines.slice(split).join(" ")] : lines;
      function drawText(lines) {
        ctx.font = "600 100px Poppins";
        const size = Math.min(h * .36, w * 96 / Math.max(...lines.map(line => ctx.measureText(line).width)));
        ctx.font = "600 " + size + "px Poppins";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        lines.forEach((line,i) => ctx.fillText(line,w/2,h/2+(i-(lines.length-1)/2)*size*1.18));
      }
      drawText(rows);
      const letters = sample(ctx,w,h,step);
      ctx.clearRect(0,0,w,h);
      if (endTitle) {
        const [first, ...rest] = endTitle.split(" ");
        drawText(surface.clientWidth < 800 ? [first, rest.join(" ")] : [endTitle]);
      } else {
        const side = Math.min(w,h)*.91;
        ctx.drawImage(image,(w-side)/2,(h-side)/2,side,side);
      }
      const symbol = sample(ctx,w,h,step);
      if (!symbol.length || !letters.length) return;
      const colors = ["#96edff","#42c4ff","#f2fcff","#b4f273"];
      particles = Array.from({length: Math.max(letters.length,symbol.length)}, (_,i) => [
        ...letters[i % letters.length], ...symbol[(i*7919) % symbol.length],
        (Math.random()-.5)*w*.22, (Math.random()-.5)*h*.52, colors[i % colors.length]
      ]);
      previous = -1;
      paint();
      surface.style.opacity = "1";
      panel.querySelector("h1").style.opacity = "0";
    }

    const observer = new ResizeObserver(layout);
    Promise.all([document.fonts.load("600 80px Poppins"), image?.decode()]).then(() => {
      if (!stopped) observer.observe(surface);
    }).catch(() => { /* Keep the HTML heading if the icon cannot load. */ });
    window.addEventListener("scroll", scroll, { passive: true });
    motion.addEventListener("change", layout);
    return () => {
      stopped = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      motion.removeEventListener("change", layout);
    };
  }, [features, title, endTitle]);

  return (
    <section ref={section} className="motion-safe:h-[calc(190svh_-_var(--bar-height))]">
      <div className={`sticky top-[var(--bar-height)] isolate flex h-[calc(100svh_-_var(--bar-height))] flex-col items-center justify-evenly overflow-hidden px-4 text-center text-white max-[540px]:px-2 ${backgrounds[theme] ?? "bg-[radial-gradient(ellipse_at_50%_110%,#086795,#092957_50%,#041830)]"}`}>
        {checkpointId && (
          <a
            href={`/#${checkpointId}`}
            aria-label={`Back to the ${program.name} checkpoint`}
            className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm text-white hover:bg-white/20 focus-visible:outline-2 md:left-8 md:top-6"
          >
            <ArrowLeft size={18} aria-hidden="true" /> Back
          </a>
        )}
        {backgrounds[theme] && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {["-rotate-8", "-rotate-6", "-rotate-4", "-rotate-2", "rotate-0", "rotate-2", "rotate-4", "rotate-6", "rotate-8"].map(angle => (
              <div key={angle} className={`absolute -top-[70%] left-1/2 h-[155%] w-[140%] -translate-x-1/2 rounded-[50%] border border-white/10 ${angle}`} />
            ))}
          </div>
        )}
        <div className="relative grid h-[36svh] w-full max-w-6xl place-items-center">
          <h1 className="text-3xl text-balance sm:text-5xl">{title}{endTitle && <span className="block">{endTitle}</span>}</h1>
          <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />
          {Symbol && <Symbol ref={icon} aria-hidden="true" size={256} strokeWidth={1.6} className="hidden" />}
        </div>
        {children && (
          <div className="aspect-video w-full max-w-[min(71svh,720px)]">
            {complete && children}
          </div>
        )}
        {features && <div className="grid w-full max-w-3xl grid-cols-4 divide-x divide-white/25">
          {features.map(([Icon,label,logo]) => <div key={label} className="flex flex-col items-center gap-2 px-1 text-[10px] sm:text-sm">
            {logo ? <img src={"/images/" + logo} alt="" className="size-10 rounded-xl bg-white object-contain p-1.5 sm:size-12 sm:p-2"/> :
              <Icon className="size-6 text-cyan-300 sm:size-8" aria-hidden="true"/>}{label}
          </div>)}
        </div>}
        {summary && <div className="max-w-3xl text-sm text-balance sm:text-xl">{summary}</div>}
        <a href="#overview" aria-label="Skip to overview"><ChevronDown className="motion-safe:animate-bounce"/></a>
      </div>
    </section>
  );
}
