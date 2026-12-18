import React from "react";
import { Building2, CheckCircle, ShieldCheck, Zap, Cloud, Cpu, GitBranch, Globe2 } from "lucide-react";

export function FeaturedDeploymentsSection() {
  const cards = [
    {
      title: "FinTech Core Platform",
      client: "InfyStrat Enterprise",
      desc: "45+ Python & Cloud Engineers deployed to secure banking & financial transaction pipelines.",
      icon: Zap,
      tag: "High Velocity",
    },
    {
      title: "Microservices Cloud Cluster",
      client: "StratNex Solutions",
      desc: "30+ Java Spring Boot architects leading distributed microservice releases.",
      icon: Building2,
      tag: "Enterprise Scale",
    },
    {
      title: "Generative AI & RAG Pipeline",
      client: "GTV Power Systems",
      desc: "25+ AI/ML specialists engineering local LLM vector search infrastructure.",
      icon: ShieldCheck,
      tag: "AI Innovation",
    },
    {
      title: "Global Event Streaming Grid",
      client: "InfyStrat Analytics",
      desc: "50+ Data engineers building real-time Kafka & Spark analytics streams.",
      icon: CheckCircle,
      tag: "Big Data",
    },
    {
      title: "Secure Cloud Migration",
      client: "StratNex Infra Team",
      desc: "35+ Cloud DevOps experts executing zero-downtime AWS and Azure migrations.",
      icon: Cloud,
      tag: "Cloud Security",
    },
    {
      title: "Real-time Analytics Engine",
      client: "GTV Power Tech Labs",
      desc: "20+ Analytics engineers powering executive dashboards and live telemetry.",
      icon: Cpu,
      tag: "Data Processing",
    },
    {
      title: "Automated CI/CD Workflows",
      client: "InfyStrat DevOps",
      desc: "40+ Engineers maintaining rigorous test automation and continuous deployment.",
      icon: GitBranch,
      tag: "DevOps",
    },
    {
      title: "Multi-Region Fault Tolerance",
      client: "StratNex Core Systems",
      desc: "30+ Architects ensuring 99.999% uptime for global enterprise clients.",
      icon: Globe2,
      tag: "Reliability",
    },
  ];

  return (
    <section className="relative z-10 w-full bg-[#f8fafc] border-t border-slate-200" aria-label="Featured Deployments">
      <div className="flex items-center justify-center w-full min-h-[220px] py-[60px] px-[4vw] bg-white box-border">
        <div className="flex flex-col items-center text-center max-w-[800px]">
          <span className="text-[#70b62c] font-['Poppins',Arial,sans-serif] text-[12px] font-bold tracking-[0.14em] uppercase mb-[8px]">
            ENTERPRISE SCALE
          </span>
          <h2 className="text-[#0b3470] font-['Poppins',Arial,sans-serif] text-[clamp(28px,3.8vw,52px)] font-extrabold tracking-[0.06em] uppercase leading-[1.15] m-0 mb-[12px]">
            FEATURED DEPLOYMENTS
          </h2>
          <p className="text-[#475569] font-['Poppins',Arial,sans-serif] text-[clamp(14px,1.1vw,17px)] font-normal leading-[1.5] m-0">
            Core enterprise client domains powered by Kaizentrix Global Solutions talent.
          </p>
        </div>
      </div>

      <div className="w-full max-w-[1200px] mx-auto px-[4vw] pb-[72px] box-border">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[24px]">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="bg-white border border-slate-200 rounded-[16px] p-[28px_24px] flex flex-col shadow-[0_4px_16px_rgba(8,36,92,0.04)] transition-all duration-250 hover:-translate-y-[4px] hover:shadow-[0_12px_28px_rgba(8,36,92,0.1)] hover:border-[#70b62c]">
                <div className="flex items-center justify-between mb-[16px]">
                  <div className="w-[46px] h-[46px] rounded-[12px] bg-[#0b3470]/[0.08] text-[#0b3470] grid place-items-center">
                    <Icon size={22} />
                  </div>
                  <span className="font-['Poppins',Arial,sans-serif] text-[11px] font-bold text-[#70b62c] bg-[#70b62c]/[0.12] py-[4px] px-[10px] rounded-full">
                    {card.tag}
                  </span>
                </div>
                <h3 className="font-['Poppins',Arial,sans-serif] text-[18px] font-bold text-[#0b3470] m-0 mb-[4px]">
                  {card.title}
                </h3>
                <span className="font-['Poppins',Arial,sans-serif] text-[13px] font-semibold text-[#0056b3] mb-[12px] block">
                  {card.client}
                </span>
                <p className="font-['Poppins',Arial,sans-serif] text-[14px] font-normal text-[#475569] leading-[1.55] m-0">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
