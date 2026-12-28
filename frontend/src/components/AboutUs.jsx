import { useEffect, useRef } from "react";
import logoReveal from "../assets/Logo Reveal.mp4";
import ProgramHero from "./ProgramHero";
import SitePage from "./SitePage";
import { BarChart3, Cloud, Code2, Database, ShieldCheck, CheckCircle2 } from "lucide-react";

const overview = [
  "Kaizentrix Global Solutions (KGS) is a global technology-driven software and product engineering company focused on delivering innovative technology solutions, product development, and digital engineering services.",
  "With a strong foundation of over 11 years of technology expertise and global industry experience, KGS operates as part of a diversified business ecosystem alongside its group companies: InfyStrat, a South Africa-based IT services company, and StratNex, an India-based IT services company.",
  "Our group also extends its expertise into Power Infrastructure and Data Centre Solutions through GTV Power Pvt. Ltd., with over 17 years of experience delivering robust infrastructure capabilities across India.",
  "At KGS, we bring together technology professionals, emerging talent, and experienced industry experts to build and deliver solutions for real-world business challenges. Our teams work across live customer engagements, product engineering initiatives, and enterprise technology projects, contributing directly to industry-driven outcomes."
];

const services = [
  "Software Development", "IT Consulting & Services",
  "Data & Analytics", "Cybersecurity",
  "Artificial Intelligence & Machine Learning", "Cloud & Infrastructure Solutions",
];
const serviceIcons = [Code2, BarChart3, Database, ShieldCheck, Code2, Cloud];

function LogoReveal() {
  const video = useRef(null);

  useEffect(() => {
    const player = video.current;
    if (!player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.1) {
        player.pause();
        return;
      }
      player.play().catch(() => {
        // Keep frame visible if autoplay is restricted.
      });
    }, { threshold: [0.1, 0.5] });

    observer.observe(player);
    return () => {
      observer.disconnect();
      player.pause();
    };
  }, []);

  return (
    <video
      ref={video}
      src={logoReveal}
      aria-label="Kaizentrix Global Solutions logo reveal"
      className="block size-full rounded-2xl object-contain drop-shadow-md"
      muted
      playsInline
      loop
      preload="auto"
    />
  );
}

export default function AboutUs() {
  return (
    <SitePage activePage="ABOUT US">
      <ProgramHero theme="cwdp" title="About" endTitle="Kaizentrix Global Solutions">
        <LogoReveal />
      </ProgramHero>
      <article id="overview" className="mx-auto max-w-6xl scroll-mt-[var(--bar-height)] px-5 py-12 md:px-10 md:py-18">
        <aside className="mb-8 rounded-3xl bg-gradient-to-br from-[#e9f4ff] to-[#f2f8ff] p-7 md:float-right md:ml-10 md:w-80 shadow-sm border border-blue-100">
          <span className="text-xs font-bold tracking-widest text-[#0056b3] uppercase">MILESTONE</span>
          <h2 className="mt-1 text-lg font-bold text-[#082b78]">Our Group&rsquo;s Age</h2>
          <strong className="my-2 block text-5xl md:text-6xl font-extrabold text-[#006bdb]">11+</strong>
          <p className="text-sm leading-relaxed text-slate-600">Years of technology expertise, software engineering excellence, and global industry partnerships.</p>
        </aside>

        <div className="max-w-4xl space-y-6 text-[17px] leading-[1.85] text-slate-700 md:text-lg">
          {overview.map(text => <p key={text} className="m-0">{text}</p>)}
        </div>

        <div className="clear-both pt-16 text-center">
          <span className="text-xs font-bold tracking-widest text-[#0056b3] uppercase">ECOSYSTEM</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-[#082b78]">Our Group of Companies</h2>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto text-sm md:text-base">Diversified technical and infrastructural capabilities delivering end-to-end enterprise solutions.</p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          {/* Clip only the stray border below InfyStrat, clear of the center label. */}
          <img className="mx-auto w-full max-w-4xl object-contain" style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 34.5% 100%, 34.5% 97%, 0 97%)" }} src="/images/about-group.png" alt="KGS, InfyStrat, StratNex and GTV Power Ecosystem" loading="lazy" />
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <section className="rounded-2xl border border-blue-100 bg-[#f7fbff] p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md hover:border-blue-200">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#0056b3] uppercase block mb-1">SOUTH AFRICA</span>
              <h3 className="text-base font-bold text-[#082b78] mb-3">InfyStrat — IT Services &amp; Solutions</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 m-0 p-0 list-none">
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-[#74c23b] shrink-0 mt-0.5" />Digital &amp; Technology Services</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-[#74c23b] shrink-0 mt-0.5" />Global Delivery &amp; Consulting</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-[#74c23b] shrink-0 mt-0.5" />Business &amp; IT Solutions</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-blue-100 bg-[#f7fbff] p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md hover:border-blue-200">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#0056b3] uppercase block mb-1">INDIA</span>
              <h3 className="text-base font-bold text-[#082b78] mb-3">StratNex — IT Services &amp; Solutions</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-700 m-0 p-0 list-none">
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-[#74c23b] shrink-0 mt-0.5" />IT Services &amp; Managed Services</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-[#74c23b] shrink-0 mt-0.5" />Cloud, Infrastructure &amp; Security</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={16} className="text-[#74c23b] shrink-0 mt-0.5" />Application Development &amp; Support</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-blue-100 bg-[#f7fbff] p-6 shadow-sm flex flex-col justify-between transition-all hover:shadow-md hover:border-blue-200">
            <div>
              <span className="text-[10px] font-bold tracking-widest text-[#0056b3] uppercase block mb-1">INFRASTRUCTURE</span>
              <h3 className="text-base font-bold text-[#082b78] mb-3">GTV Power — Power &amp; Energy Business</h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed m-0">
              Power infrastructure and data centre solutions with 17+ years of experience delivering robust engineering capabilities across India.
            </p>
          </section>
        </div>
      </article>

      <section className="bg-[#0b205a] px-6 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <span className="text-xs font-bold tracking-widest text-[#b5ef82] uppercase block mb-2">EXPERTISE</span>
          <h2 className="mb-8 text-3xl md:text-4xl font-bold">Our Core Services</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[index];
              return (
                <li className="flex items-center gap-4 rounded-xl border border-blue-100 bg-white px-5 py-4 text-[#0b205a] transition-colors hover:bg-blue-50 hover:border-blue-300" key={service}>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e4f0ff] text-[#064c9a]">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span className="font-semibold text-base text-[#0b205a]">{service}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </SitePage>
  );
}
