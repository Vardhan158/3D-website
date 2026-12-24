import { useEffect, useRef } from "react";
import logoReveal from "../assets/Logo Reveal.mp4";
import ProgramHero from "./ProgramHero";
import SitePage from "./SitePage";

const overview = [
  "Kaizentrix Global Solutions (KGS) is an Global technology-driven software and product engineering company focused on delivering innovative technology solutions, product development and digital engineering services.",
  "With a strong foundation of over 11 years of technology expertise and global industry experience, KGS operates as part of a diversified business ecosystem alongside its group companies, InfyStrat, an South Africa-based IT services company and StratNex, an India-based IT services company.",
  "Our group also extends its expertise into Power Infrastructure and Data Centre Solutions through GTV Power Pvt. Ltd., with over 17 years of experience delivering infrastructure capabilities across India.",
  "At KGS, we bring together technology professionals, emerging talent and experienced industry experts to build and deliver solutions for real-world business challenges. Our teams work across live customer engagements, product engineering initiatives and enterprise technology projects, contributing directly to industry-driven outcomes."
];

const services = [
  "Software Development", "IT Consulting & Services",
  "Data & Analytics", "Cybersecurity",
  "Artificial Intelligence & Machine Learning", "Cloud & Infrastructure Solutions",
];

function LogoReveal() {
  const video = useRef(null);

  useEffect(() => {
    const player = video.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5 || player.ended) return;
      observer.disconnect();
      player.play().catch(() => {
        // Keep the frame visible if autoplay is blocked.
      });
    }, { threshold: 0.5 });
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
      className="block size-full rounded-2xl object-contain"
      muted
      playsInline
      loop
      preload="metadata"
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
        <aside className="mb-6 rounded-3xl bg-[#e9f4ff] p-7 md:float-right md:ml-10 md:w-72">
          <h2 className="text-xl">Our Group&rsquo;s Age</h2>
          <strong className="my-3 block text-6xl text-[#006bdb]">11 +</strong>
          <p>years of technology expertise and global industry partnerships.</p>
        </aside>
        {overview.map(text => <p key={text} className="mb-4 md:text-lg">{text}</p>)}
        <h2 className="clear-both pt-10 text-center text-3xl">Our Group of Companies</h2>
        <img className="mx-auto mt-5 w-full max-w-4xl" src="/images/about-group.png" alt="KGS, InfyStrat, StratNex and GTV Power" />
        <div className="mt-6 space-y-4 md:sr-only">
          <section>
            <h3>InfyStrat &mdash; IT Services &amp; Solutions (South Africa)</h3>
            <ul><li>Digital &amp; Technology Services</li><li>Global Delivery &amp; Consulting</li><li>Business &amp; IT Solutions</li></ul>
          </section>
          <section>
            <h3>StratNex &mdash; IT Services &amp; Solutions (India)</h3>
            <ul><li>IT Services &amp; Managed Services</li><li>Cloud, Infrastructure &amp; Security</li><li>Application Development &amp; Support</li></ul>
          </section>
          <h3>GTV Power &mdash; Power &amp; Energy Business</h3>
        </div>
      </article>
      <section className="bg-[#0b205a] px-6 py-12 text-white">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-7 text-3xl">Our Core Services</h2>
          <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
            {services.map(service => <li className="border-l-4 border-[#74c23b] pl-4 text-white!" key={service}>{service}</li>)}
          </ul>
        </div>
      </section>
    </SitePage>
  );
}
