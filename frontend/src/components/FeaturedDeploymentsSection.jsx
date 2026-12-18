import { useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";

// KGS Industry Experience Guide, pages 4–7.
const streams = [
  {
    title: "AIML",
    subtitle: "Artificial Intelligence & Machine Learning",
    icon: () => <img src="/images/aiml-logo.jpg" alt="" width="30" height="30" className="size-[30px] scale-125 object-cover mix-blend-multiply" />,
    page: 6,
    summary: "Train models, build AI agents and deploy applications with professional engineers.",
    skills: [
      "Mathematical and programming foundations for AI",
      "Machine learning and pattern recognition",
      "Deep learning and computer vision",
      "Generative AI and agent deployment",
      "MLOps, model deployment and monitoring",
      "Data preparation and feature engineering",
      "Responsible AI, transparency and security",
    ],
    roles: [
      "AI/ML Engineer", "Generative AI Engineer", "Machine Learning Engineer",
      "Deep Learning Engineer", "NLP Engineer", "Computer Vision Engineer",
      "LLM Application Developer", "RAG Engineer", "AI Automation Engineer",
      "MLOps Engineer", "AI Agent Developer", "Data Science Engineer",
    ],
  },
  {
    title: "Python Full Stack",
    subtitle: "Web applications and APIs",
    icon: () => <img src="/images/python-logo-notext.png" alt="" width="30" height="30" className="size-[30px] object-contain" />,
    page: 4,
    summary: "Build a web interface, connect it to Python services and automate cloud deployments.",
    skills: [
      "Frontend development and Python backend services",
      "Database storage and management",
      "AI tools and intelligent application features",
      "Cloud deployment and security",
      "Automated builds, tests and releases with CI/CD",
    ],
    roles: [
      "Python Full Stack Developer", "Python Backend Developer", "Django Developer",
      "FastAPI Developer", "React.js + Python Full Stack Developer", "Python REST API Developer",
      "Python Software Developer", "Python Application Developer", "Python Automation Engineer",
    ],
  },
  {
    title: "Java Full Stack",
    subtitle: "Enterprise applications and microservices",
    icon: () => <img src="/images/java-logo.webp" alt="" width="30" height="30" className="size-[30px] object-contain mix-blend-multiply" />,
    page: 5,
    summary: "Develop enterprise applications with Java, from user interfaces to APIs and cloud services.",
    skills: [
      "Frontend development and Java backend services",
      "Database storage and retrieval",
      "AI integration in Java applications",
      "Cloud deployment, scaling and security",
      "Automated builds, tests and releases with CI/CD",
    ],
    roles: [
      "Java Full Stack Developer", "Java Backend Developer", "Spring Boot Developer",
      "Microservices Developer", "Java API Developer", "React.js + Java Full Stack Developer",
      "Enterprise Java Application Developer", "Java Cloud Application Developer",
    ],
  },
  {
    title: "Data Engineering",
    subtitle: "Data pipelines and analytics",
    icon: () => <img src="/images/data-engineering-logo.webp" alt="" width="30" height="30" className="size-[30px] rounded-full object-contain" />,
    page: 7,
    summary: "Use Python and SQL to bring data together, transform it and prepare it for analysis.",
    skills: [
      "Python programming and SQL queries",
      "Data ingestion from multiple sources",
      "Data storage and warehousing",
      "Data processing and transformation",
      "Analytics and data visualisation",
      "Cloud platforms and security",
      "CI/CD and AI-assisted pipeline development",
    ],
    roles: [
      "Data Engineer", "Python Data Engineer", "ETL / ELT Developer", "Big Data Engineer",
      "Cloud Data Engineer", "Azure Data Engineer", "AWS Data Engineer", "Data Pipeline Developer",
      "Data Warehouse Developer", "Analytics Engineer",
    ],
  },
];

function StreamCard({ stream }) {
  const dialog = useRef(null);
  const [showRoles, setShowRoles] = useState(false);
  const isAiml = stream.title === "AIML";
  const { title, subtitle, icon: Icon, summary, skills, roles, page } = stream;

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      <div className="mb-5 grid size-12 place-items-center rounded-xl bg-[#0b3470]/8 text-[#0b3470]">
        <Icon aria-hidden="true" />
      </div>
      <h3 className="text-xl leading-tight">{title}</h3>
      <p className="mt-2 text-sm text-[#0056b3] lg:min-h-12">{subtitle}</p>
      <p className="mt-3 mb-6 text-sm leading-relaxed text-slate-600">{summary}</p>
      <button
        type="button"
        aria-label={`Explore ${title}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current.showModal()}
        className="mt-auto flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-lg bg-[#0b3470] px-4 text-sm text-white transition-colors hover:bg-[#0056b3] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Explore <ArrowRight size={17} aria-hidden="true" />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={`stream-title-${page}`}
        onKeyDown={(event) => event.stopPropagation()}
        onClose={() => setShowRoles(false)}
        className={`m-auto overflow-y-auto overscroll-contain rounded-2xl bg-white text-[#0b3470] shadow-xl backdrop:bg-[#051a38]/65 ${
          isAiml ? "max-h-[94dvh] w-[min(94vw,980px)] [@media(max-height:720px)]:[&>header]:py-1" : "max-h-[85dvh] w-[min(92vw,660px)]"
        }`}
      >
        <header className="sticky top-0 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4">
          <h3 id={`stream-title-${page}`} className="text-xl">{title}</h3>
          <form method="dialog">
            <button type="submit" aria-label="Close details" className="grid size-11 cursor-pointer place-items-center rounded-full bg-slate-100 hover:bg-slate-200">
              <X size={20} aria-hidden="true" />
            </button>
          </form>
        </header>
        <div className={isAiml ? "grid gap-3 p-4 text-sm leading-snug [@media(max-height:720px)]:gap-2 [@media(max-height:720px)]:p-3 [@media(max-height:720px)]:[&>p:nth-child(2)]:hidden [@media(max-height:720px)]:[&>p:first-child]:text-sm md:p-6 lg:grid-cols-2 lg:gap-x-8 lg:[&>p]:col-span-2" : "space-y-5 p-6 text-sm leading-relaxed"}>
          <p className="text-lg text-[#0056b3]">{subtitle}</p>
          <p className="text-slate-600">{summary}</p>
          {isAiml && (
            <div className="flex rounded-lg bg-slate-100 p-1 lg:hidden">
              {["Skills", "Deployment roles"].map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={showRoles === (index === 1)}
                  onClick={() => setShowRoles(index === 1)}
                  className="min-h-10 flex-1 cursor-pointer rounded-md text-xs aria-pressed:bg-[#0b3470] aria-pressed:text-white"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
          <div className={isAiml && showRoles ? "hidden lg:block" : undefined}>
            <h4 className={isAiml ? "mb-2 hidden text-base lg:block" : "mb-2 text-base"}>Skills you’ll build</h4>
            <ul className="list-disc space-y-1 pl-5 text-slate-700 marker:text-[#538b1c]">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
          <div className={isAiml && !showRoles ? "hidden lg:block" : undefined}>
            <h4 className={isAiml ? "mb-2 hidden text-base lg:block" : "mb-3 text-base"}>Deployment roles</h4>
            <ul className={isAiml ? "grid grid-cols-2 gap-1.5" : "flex flex-wrap gap-2"}>
              {roles.map((role) => <li key={role} className={isAiml ? "flex items-center rounded-lg bg-blue-50 px-2 py-1 text-xs" : "rounded-lg bg-blue-50 px-3 py-1.5 text-xs"}>{role}</li>)}
            </ul>
          </div>
          <p className="text-xs text-slate-500">KGS Industry Experience Guide, page {page}</p>
        </div>
      </dialog>
    </article>
  );
}

export function FeaturedDeploymentsSection() {
  return (
    <section aria-labelledby="deployment-streams-title" className="relative z-10 border-t border-slate-200 bg-slate-50 px-[4vw] py-16 text-[#0b3470]">
      <header className="mx-auto mb-10 max-w-4xl text-center">
        <h2 id="deployment-streams-title" className="text-[clamp(28px,3.6vw,48px)] leading-tight tracking-wide">
          OUR DEPLOYMENT STREAMS
        </h2>
        <p className="mt-3 text-slate-600">Explore the skills and project roles in each KGS stream.</p>
      </header>
      <div className="mx-auto grid max-w-[1240px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {streams.map((stream) => <StreamCard key={stream.title} stream={stream} />)}
      </div>
    </section>
  );
}
