import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/600.css";
import "./index.css";
import "./App.css";
import "./programs.css";
import { Navbar } from "./components/Navbar";
import { checkpointDetails as guide } from "./content/details";
import { globalPresence } from "./content/global";

const streams = [
  [4, "python-full-stack", "Build a React interface, connect it to a Django REST API and deploy the application in the cloud."],
  [5, "java-full-stack", "Build enterprise applications with Java and Spring Boot, from database queries to microservices."],
  [6, "ai-ml-lab", "Train and evaluate models, build AI agents and monitor deployed applications."],
  [7, "data-engineering", "Collect data from multiple sources, transform it with Spark and create dashboards for business teams."],
];

function GuideLink({ page }) {
  return (
    <a className="guide-link" href={`/programs/guide-${page}.jpg`} target="_blank" rel="noreferrer">
      View guide page {page} <ArrowUpRight size={16} />
    </a>
  );
}

function Topics({ items }) {
  return (
    <dl>
      {items.map(({ text }) => {
        const [name, ...description] = text.split(": ");
        return (
          <div key={name}>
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
    <details>
      <summary>
        <img src={`/images/${image}-corporate.webp`} alt="" loading="lazy" />
        <div>
          <small>Stream 0{page - 3}</small>
          <h3>{title.split(" (Stream")[0]}</h3>
          <p>{summary}</p>
        </div>
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className="curriculum">
        <h4>Skills and technologies</h4>
        <Topics items={items[1].children} />
        <h4>Project roles</h4>
        <ul className="roles">{roles.map(role => <li key={role}>{role}</li>)}</ul>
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
    <>
      <Navbar programsActive menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        setContactOpen={() => { setMenuOpen(false); contact.current.showModal(); }} />
      <main className="programs">
        <section className="intro">
          <small>KGS Industry Experience Guide</small>
          <h1>Programs</h1>
          <p>Compare two routes into KGS engineering teams and explore the skills you’ll use on client and in-house projects.</p>
          <nav aria-label="Program sections">
            <a href="#pathways">Hiring pathways</a>
            <a href="#streams">Technical streams</a>
            <a href="#deployment">15-day preparation</a>
            <a href="#techtalk">TechTalk Friday</a>
          </nav>
        </section>
        <section id="pathways">
          <small>Interview · Hire · Train · Deploy</small>
          <h2>Hiring pathways</h2>
          <p>After interviews and selection, KGS hires candidates for one of two development programs.</p>
          <div className="pathways">
            {pathways.map(({ text, children }, index) => {
              const [code, name] = text.split(": ");
              return (
                <article key={code}>
                  <small>{code}</small>
                  <h3>{name.split(" (")[0]}</h3>
                  <p>{index === 0
                    ? "Build enterprise engineering skills through a structured program with KGS engineers, from project planning to delivery."
                    : "If you have internship or project experience, apply those skills in an intensive program that prepares you for project delivery."}</p>
                  <ul>{children.map(item => <li key={item.text}>{item.text}</li>)}</ul>
                </article>
              );
            })}
          </div>
          <GuideLink page={3} />
        </section>
        <section id="streams">
          <h2>Technical streams</h2>
          <p>Open a stream to compare the curriculum, technologies and project roles.</p>
          {streams.map(([page, image, summary]) =>
            <Stream key={page} page={page} image={image} summary={summary} />
          )}
        </section>
        <section id="deployment">
          <h2>15 days to project deployment</h2>
          <p>Prepare for your first assignment with a client or an internal KGS team.</p>
          <Topics items={guide[8].items.slice(2)} />
          <GuideLink page={8} />
        </section>
        <section id="techtalk">
          <h2>KGS TechTalk Friday</h2>
          <p>Monthly technology sessions with industry speakers featured in the guide.</p>
          <Topics items={guide[9].items[1].children.filter(item => item.text.includes(": "))} />
          <GuideLink page={9} />
        </section>
        <dialog ref={contact} aria-labelledby="contact-heading">
          <h2 id="contact-heading">Contact KGS</h2>
          <a href="tel:+919187980031">+91 91879 80031</a>
          <a href="tel:08023143355">080-2314 3355</a>
          <a href="mailto:enquiry@kaizentrixglobal.com">enquiry@kaizentrixglobal.com</a>
          <a href={globalPresence.mapUrl}>{globalPresence.address}</a>
          <form method="dialog"><button>Close</button></form>
        </dialog>
      </main>
    </>
  );
}
