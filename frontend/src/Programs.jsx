import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "./index.css";
import { Navbar } from "./components/Navbar";
import { checkpointDetails as guide } from "./content/details";
import { globalPresence } from "./content/global";

const sectionStyle = "scroll-mt-[var(--bar-height)] border-b border-[#e1e9f2] px-[max(6vw,calc((100vw_-_1120px)/2))] py-[clamp(32px,5vw,64px)]";
const heading = "mb-3 text-[clamp(28px,3vw,40px)] leading-[1.2] text-balance";
const action = "cursor-pointer rounded-[9px] bg-[#0754a6] px-4 py-2.5 text-sm text-white hover:bg-[#092957]";

const streams = [
  [4, "python-full-stack", "Build a React interface, connect it to a Django REST API and deploy the application in the cloud."],
  [5, "java-full-stack", "Build enterprise applications with Java and Spring Boot, from database queries to microservices."],
  [6, "ai-ml-lab", "Train and evaluate models, build AI agents and monitor deployed applications."],
  [7, "data-engineering", "Collect data from multiple sources, transform it with Spark and create dashboards for business teams."],
];

function GuideLink({ page }) {
  return (
    <a className="mt-[22px] inline-flex items-center gap-1 text-[#0056b3] hover:underline" href={`/programs/guide-${page}.jpg`} target="_blank" rel="noreferrer">
      View guide page {page} <ArrowUpRight size={16} />
    </a>
  );
}

function Topics({ items }) {
  return (
    <dl className="mt-5">
      {items.map(({ text }) => {
        const [name, ...description] = text.split(": ");
        return (
          <div key={name} className="grid gap-1 border-t border-[#dae5ef] py-3.5 min-[761px]:grid-cols-[34%_1fr] min-[761px]:gap-[4%]">
            <dt>{name}</dt>
            <dd>{description.join(": ")}</dd>
          </div>
        );
      })}
    </dl>
  );
}

const programs = [
  { id: "python", name: "Python Full Stack", logo: "python-logo-notext.png", page: 4 },
  { id: "java", name: "Java Full Stack", logo: "java-logo.webp", page: 5 },
  { id: "ai-ml", name: "Artificial Intelligence & Machine Learning", logo: "aiml-logo.jpg", page: 6 },
  { id: "data", name: "Data Engineering", logo: "data-engineering-logo.webp", page: 7 },
];

const pathways = [
  { id: "cwdp", name: "Corporate Workforce Development", page: 3, pathway: 3,
    summary: "Build enterprise engineering skills through a structured program with KGS engineers, from project planning to delivery." },
  { id: "csap", name: "Corporate Skill Accelerator", page: 3, pathway: 4,
    summary: "Apply your internship or project experience in an intensive program that prepares you for project delivery." },
];

const extras = [
  { id: "deployment", name: "15 days to project deployment", page: 8, summary: "Prepare for your first assignment with a client or an internal KGS team." },
  { id: "techtalk", name: "KGS TechTalk Friday", page: 9, summary: "Monthly technology sessions with industry speakers featured in the guide." },
];

function rolesFor(page) {
  return guide[page].items[0].text.split(": ")[1].split(" · ");
}

function Catalog() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-12 pb-14 lg:pt-20">
      <h1 className="mb-9 flex items-center justify-center gap-5 text-3xl uppercase sm:text-[42px] before:h-px before:w-24 before:bg-[#0056b3] after:h-px after:w-24 after:bg-[#0056b3]">
        <span><span className="text-[#0056b3]">Pro</span>grams</span>
      </h1>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {programs.map(({ id, name, logo, page }, index) => (
          <article key={id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-[0_5px_20px_#09295712] transition hover:-translate-y-1 hover:shadow-lg sm:p-4">
            <div className="flex min-h-20 items-center gap-2 max-[480px]:flex-col max-[480px]:items-start">
              <img className="size-14 shrink-0 rounded-lg object-contain" src={"/images/" + logo} alt="" />
              <div>
                <span className="text-xs tracking-wide text-[#0056b3] uppercase">Stream {index + 1}</span>
                <h2 className="text-base leading-snug">{name}</h2>
              </div>
            </div>
            <div className="mt-auto mb-5 space-y-3 pt-3 text-xs">
              <div className="h-0.5 w-5 bg-[#0056b3]" />
              <p className="text-sm">{streams[index][2]}</p>
              <p>{guide[page].items[1].children.length} skill areas · {rolesFor(page).length} project roles</p>
            </div>
            <a href={"?program=" + id} aria-label={"Explore " + name} className="flex items-center justify-center gap-2 rounded-md border border-[#0056b3] py-2.5 text-xs text-[#0056b3] transition-colors hover:bg-[#0056b3] hover:text-white">
              Explore <ArrowRight size={16} />
            </a>
          </article>
        ))}
      </div>
      <nav aria-label="Hiring pathways" className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
        <h2>Hiring pathways</h2>
        {pathways.map(({ id, name }) => (
          <a key={id} href={"?program=" + id} className="text-[#0056b3] hover:underline">
            {name} Program ({id.toUpperCase()}) ↗
          </a>
        ))}
      </nav>
    </section>
  );
}

function ProgramDetail({ program }) {
  const { page, pathway, name, summary } = program;
  const { items, title } = guide[page];
  const stream = streams.find(([number]) => number === page);
  const path = items[pathway];
  const topics = stream ? items[1].children : page === 8 ? items.slice(2) :
    page === 9 ? items[1].children.filter(item => item.text.includes(": ")) : [];
  return (
    <>
      <section className="bg-linear-to-br from-[#092957] to-[#0056b3] px-5 py-14 text-center text-white sm:py-20">
        <a href="/programs/" className="inline-flex items-center gap-2 text-sm hover:underline"><ArrowLeft size={16} /> All programs</a>
        <h1 className="mx-auto my-6 max-w-4xl text-3xl text-balance sm:text-5xl">
          {stream ? title.split(" (Stream")[0] : pathway ? name + " Program (" + program.id.toUpperCase() + ")" : name}
        </h1>
        <div className="mx-auto max-w-2xl font-normal leading-7">{summary || stream[2]}</div>
      </section>
      <section className={sectionStyle}>
        <h2 className={heading}>{stream ? "Skills and technologies" : pathway ? "Program highlights" : page === 8 ? "Deployment preparation" : "Industry speakers"}</h2>
        {pathway ? <>
          <p>Interview · Hire · Train · Deploy</p>
          <ul className="mt-5 ml-5 list-disc space-y-2 marker:text-[#579b28]">{path.children.map(item => <li key={item.text}>{item.text}</li>)}</ul>
        </> : <Topics items={topics} />}
        {stream && <>
          <h2 className={heading + " mt-10"}>Project roles</h2>
          <ul className="flex flex-wrap gap-2">{rolesFor(page).map(role => <li className="rounded-lg bg-[#f1f7ff] px-3 py-1.5 text-sm" key={role}>{role}</li>)}</ul>
        </>}
        <GuideLink page={page} />
      </section>
    </>
  );
}

function ProgramFooter() {
  return (
    <footer className="grow bg-[#092957] px-6 py-12 text-sm leading-7 text-white">
      <div className="mx-auto grid max-w-[1200px] gap-9 md:grid-cols-3">
        <div>
          <a href="/"><img className="mb-4 w-32 rounded-lg bg-white" src="/images/logo-kgs-transparent.png" alt="KGS home" /></a>
          <div>Kaizentrix Global Solutions</div>
          <a href="https://skillmeter.kaizentrixglobal.com" className="text-green-300 hover:underline">Student Portal ↗</a>
        </div>
        <nav aria-label="Program resources" className="flex flex-col items-start gap-2">
          <h2 className="uppercase text-green-300">Program resources</h2>
          <a href="/programs/" className="hover:underline">All programs</a>
          {extras.map(item => <a key={item.id} className="hover:underline" href={"?program=" + item.id}>{item.name} ↗</a>)}
        </nav>
        <address className="flex flex-col gap-2 font-normal not-italic">
          <h2 className="font-semibold text-green-300 uppercase">Contact KGS</h2>
          <a className="hover:underline" href={globalPresence.mapUrl}>{globalPresence.address}</a>
          <a href="tel:+919187980031">+91 91879 80031</a>
          <a className="wrap-anywhere" href="mailto:enquiry@kaizentrixglobal.com">enquiry@kaizentrixglobal.com</a>
        </address>
      </div>
    </footer>
  );
}

export default function Programs() {
  const [menuOpen, setMenuOpen] = useState(false);
  const contact = useRef(null);
  const selected = new URLSearchParams(window.location.search).get("program");
  const program = [...programs, ...pathways, ...extras].find(item => item.id === selected);
  return (
    <div className="flex min-h-dvh flex-col [--bar-height:clamp(58px,8.4dvh,80px)]">
      <Navbar programsActive menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        setContactOpen={() => { setMenuOpen(false); contact.current.showModal(); }} />
      <main className="bg-white pt-[var(--bar-height)] text-[#092957] [&_:is(p,li,dd)]:font-normal [&_:is(p,li,dd)]:text-[#354b65] [&_:is(p,li,dd)]:leading-[1.65]">
        {program ? <ProgramDetail program={program} /> : <Catalog />}
        <dialog className="m-auto w-[min(90%,460px)] rounded-[18px] p-7 text-inherit backdrop:bg-[#092957]/40 [&_a]:my-3.5 [&_a]:block [&_a]:wrap-anywhere [&_a]:text-[#0056b3]" ref={contact} aria-labelledby="contact-heading">
          <h2 className={heading} id="contact-heading">Contact KGS</h2>
          <a href="tel:+919187980031">+91 91879 80031</a>
          <a href="tel:08023143355">080-2314 3355</a>
          <a href="mailto:enquiry@kaizentrixglobal.com">enquiry@kaizentrixglobal.com</a>
          <a href={globalPresence.mapUrl}>{globalPresence.address}</a>
          <form method="dialog"><button className={action}>Close</button></form>
        </dialog>
      </main>
      <ProgramFooter />
    </div>
  );
}
