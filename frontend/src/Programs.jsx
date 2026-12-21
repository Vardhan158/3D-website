import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "./index.css";
import { Navbar } from "./components/Navbar";
import { checkpointDetails as guide } from "./content/details";
import { globalPresence } from "./content/global";

const sectionStyle = "scroll-mt-[var(--bar-height)] border-b border-[#e1e9f2] px-[max(6vw,calc((100vw_-_1120px)/2))] py-[clamp(32px,5vw,64px)]";
const heading = "mb-3 text-[clamp(28px,3vw,40px)] leading-[1.2] text-balance";
const subheading = "my-1.5 text-[clamp(20px,2vw,26px)] leading-[1.2] text-balance";
const eyebrow = "text-[13px] uppercase tracking-[0.12em] text-[#0056b3]";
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

function Stream({ page, image, summary }) {
  const { title, items } = guide[page];
  const roles = items[0].text.split(": ")[1].split(" · ");
  return (
    <details className="group mt-5 rounded-[18px] border border-[#d7e3ef]">
      <summary className="group/summary grid cursor-pointer grid-cols-[1fr_auto] items-center gap-3.5 p-[18px] min-[761px]:grid-cols-[24%_1fr_auto] min-[761px]:gap-[3%] [&::-webkit-details-marker]:hidden">
        <img className="col-span-full aspect-[1.7] w-full rounded-xl object-cover min-[761px]:col-auto" src={`/images/${image}-corporate.webp`} alt="" loading="lazy" />
        <div>
          <small className={eyebrow}>Stream 0{page - 3}</small>
          <h3 className={subheading + " group-hover/summary:text-[#0056b3]"}>{title.split(" (Stream")[0]}</h3>
          <p>{summary}</p>
        </div>
        <ChevronDown className="group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="px-[4%] pb-7">
        <h4 className="mt-[22px] mb-3 text-xl">Skills and technologies</h4>
        <Topics items={items[1].children} />
        <h4 className="mt-[22px] mb-3 text-xl">Project roles</h4>
        <ul className="flex flex-wrap gap-2 [&>li]:rounded-lg [&>li]:bg-[#f1f7ff] [&>li]:px-3 [&>li]:py-1.5 [&>li]:text-sm">{roles.map(role => <li key={role}>{role}</li>)}</ul>
        <GuideLink page={page} />
      </div>
    </details>
  );
}

export default function Programs() {
  const [menuOpen, setMenuOpen] = useState(false);
  const contact = useRef(null);
  const pathways = guide[3].items.slice(3, 5);
  return (
    <div className="[--bar-height:clamp(58px,8.4dvh,80px)]">
      <Navbar programsActive menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        setContactOpen={() => { setMenuOpen(false); contact.current.showModal(); }} />
      <main className="bg-white pt-[var(--bar-height)] pb-16 text-[#092957] [&_:is(p,li,dd)]:font-normal [&_:is(p,li,dd)]:text-[#354b65] [&_:is(p,li,dd)]:leading-[1.65]">
        <section className={sectionStyle + " relative isolate bg-[#f5f9ff] [&_p]:mt-5 min-[761px]:[&_p]:max-w-[min(48%,490px)]"}>
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-[url(/images/hire-train-deploy-interview-corporate.webp)] bg-size-[68%_auto] bg-position-[right_40%] bg-no-repeat mask-[linear-gradient(90deg,transparent_38%,black_76%)] min-[761px]:block" />
          <small className={eyebrow}>KGS Industry Experience Guide</small>
          <h1 className="text-[clamp(44px,6vw,80px)] leading-[1.2] tracking-[-0.05em]">Programs</h1>
          <p>Compare two routes into KGS engineering teams and explore the skills you’ll use on client and in-house projects.</p>
          <nav className="mt-5 flex flex-wrap gap-2 min-[761px]:max-w-[min(48%,490px)]" aria-label="Program sections">
            <a className={action} href="#pathways">Hiring pathways</a>
            <a className={action} href="#streams">Technical streams</a>
            <a className={action} href="#deployment">15-day preparation</a>
            <a className={action} href="#techtalk">TechTalk Friday</a>
          </nav>
        </section>
        <section className={sectionStyle} id="pathways">
          <small className={eyebrow}>Interview · Hire · Train · Deploy</small>
          <h2 className={heading}>Hiring pathways</h2>
          <p>After interviews and selection, KGS hires candidates for one of two development programs.</p>
          <div className="mt-6 grid gap-5 min-[761px]:grid-cols-2">
            {pathways.map(({ text, children }, index) => {
              const [code, name] = text.split(": ");
              return (
                <article className="rounded-[20px] bg-[#f1f7ff] p-[clamp(20px,3vw,36px)] even:bg-[#f2f9ec]" key={code}>
                  <small className={eyebrow}>{code}</small>
                  <h3 className={subheading}>{name.split(" (")[0]}</h3>
                  <p>{index === 0
                    ? "Build enterprise engineering skills through a structured program with KGS engineers, from project planning to delivery."
                    : "If you have internship or project experience, apply those skills in an intensive program that prepares you for project delivery."}</p>
                  <ul className="mt-4 ml-5 list-disc marker:text-[#579b28]">{children.map(item => <li key={item.text}>{item.text}</li>)}</ul>
                </article>
              );
            })}
          </div>
          <GuideLink page={3} />
        </section>
        <section className={sectionStyle} id="streams">
          <h2 className={heading}>Technical streams</h2>
          <p>Open a stream to compare the curriculum, technologies and project roles.</p>
          {streams.map(([page, image, summary]) =>
            <Stream key={page} page={page} image={image} summary={summary} />
          )}
        </section>
        <section className={sectionStyle} id="deployment">
          <h2 className={heading}>15 days to project deployment</h2>
          <p>Prepare for your first assignment with a client or an internal KGS team.</p>
          <Topics items={guide[8].items.slice(2)} />
          <GuideLink page={8} />
        </section>
        <section className={sectionStyle} id="techtalk">
          <h2 className={heading}>KGS TechTalk Friday</h2>
          <p>Monthly technology sessions with industry speakers featured in the guide.</p>
          <Topics items={guide[9].items[1].children.filter(item => item.text.includes(": "))} />
          <GuideLink page={9} />
        </section>
        <dialog className="m-auto w-[min(90%,460px)] rounded-[18px] p-7 text-inherit backdrop:bg-[#092957]/40 [&_a]:my-3.5 [&_a]:block [&_a]:wrap-anywhere [&_a]:text-[#0056b3]" ref={contact} aria-labelledby="contact-heading">
          <h2 className={heading} id="contact-heading">Contact KGS</h2>
          <a href="tel:+919187980031">+91 91879 80031</a>
          <a href="tel:08023143355">080-2314 3355</a>
          <a href="mailto:enquiry@kaizentrixglobal.com">enquiry@kaizentrixglobal.com</a>
          <a href={globalPresence.mapUrl}>{globalPresence.address}</a>
          <form method="dialog"><button className={action}>Close</button></form>
        </dialog>
      </main>
    </div>
  );
}
