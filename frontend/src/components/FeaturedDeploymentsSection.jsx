import { ArrowRight } from "lucide-react";

// KGS Industry Experience Guide, pages 4–7.
const streams = [
  {
    title: "AIML",
    subtitle: "Artificial Intelligence & Machine Learning",
    icon: () => <img src="/images/aiml-logo.jpg" alt="" width="30" height="30" className="size-[30px] scale-125 object-cover mix-blend-multiply" />,
    id: "ai-ml",
    summary: "Train models, build AI agents and deploy applications with professional engineers.",
  },
  {
    title: "Python Full Stack",
    subtitle: "Web applications and APIs",
    icon: () => <img src="/images/python-logo-notext.png" alt="" width="30" height="30" className="size-[30px] object-contain" />,
    id: "python",
    summary: "Build a web interface, connect it to Python services and automate cloud deployments.",
  },
  {
    title: "Java Full Stack",
    subtitle: "Enterprise applications and microservices",
    icon: () => <img src="/images/java-logo.webp" alt="" width="30" height="30" className="size-[30px] object-contain mix-blend-multiply" />,
    id: "java",
    summary: "Develop enterprise applications with Java, from user interfaces to APIs and cloud services.",
  },
  {
    title: "Data Engineering",
    subtitle: "Data pipelines and analytics",
    icon: () => <img src="/images/data-engineering-logo.webp" alt="" width="30" height="30" className="size-[30px] rounded-full object-contain" />,
    id: "data",
    summary: "Use Python and SQL to bring data together, transform it and prepare it for analysis.",
  },
];

function StreamCard({ stream }) {
  const { title, subtitle, icon: Icon, summary, id } = stream;

  return (
    <article className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-lg">
      <div className="mb-5 grid size-12 place-items-center rounded-xl bg-[#0b3470]/8 text-[#0b3470]">
        <Icon aria-hidden="true" />
      </div>
      <h3 className="text-xl leading-tight">{title}</h3>
      <p className="mt-2 text-sm text-[#0056b3] lg:min-h-12">{subtitle}</p>
      <p className="mt-3 mb-6 text-sm leading-relaxed text-slate-600">{summary}</p>
      <a href={"/programs/?program=" + id}
        aria-label={`Explore ${title}`}
        className="mt-auto flex min-h-11 cursor-pointer items-center justify-center gap-3 rounded-lg bg-[#0b3470] px-4 text-sm text-white transition-colors hover:bg-[#0056b3] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        Explore <ArrowRight size={17} aria-hidden="true" />
      </a>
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
