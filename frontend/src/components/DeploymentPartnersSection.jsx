import React from "react";
import { Building2, CheckCircle, Shield, Zap, Globe, Briefcase } from "lucide-react";

export function DeploymentPartnersSection() {
  const partners = [
    { name: "InfyStrat Global", sector: "FinTech & Core Banking", scale: "450+ Placements", icon: Zap },
    { name: "StratNex Solutions", sector: "Cloud & Microservices", scale: "380+ Placements", icon: Briefcase },
    { name: "GTV Power Systems", sector: "AI & RAG Infrastructure", scale: "290+ Placements", icon: Shield },
    { name: "TechCorp Global", sector: "Enterprise Full Stack", scale: "520+ Placements", icon: Globe },
    { name: "NexaSystems Tech", sector: "Data Engineering", scale: "310+ Placements", icon: CheckCircle },
    { name: "CloudVortex Inc.", sector: "DevOps & Cloud Security", scale: "240+ Placements", icon: Building2 },
  ];

  return (
    <section className="relative z-10 w-full bg-[#f8fafc] border-t border-slate-200 py-16 px-[4vw]" aria-label="Our Deployment Partners">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center">
        <span className="text-[#70b62c] font-['Poppins',Arial,sans-serif] text-[12px] font-bold tracking-[0.14em] uppercase mb-2">
          GLOBAL ECOSYSTEM
        </span>
        <h2 className="text-[#0b3470] font-['Poppins',Arial,sans-serif] text-[clamp(28px,3.8vw,48px)] font-extrabold tracking-[0.06em] uppercase leading-[1.15] m-0 mb-3">
          OUR DEPLOYMENT PARTNERS
        </h2>
        <p className="text-[#475569] font-['Poppins',Arial,sans-serif] text-[clamp(14px,1.1vw,17px)] font-normal max-w-[700px] mx-auto mb-12 leading-[1.5]">
          Trusted enterprise partners who collaborate with Kaizentrix Global Solutions to deploy elite engineering talent worldwide.
        </p>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6 w-full">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex items-center gap-4 shadow-[0_4px_16px_rgba(8,36,92,0.04)] transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(8,36,92,0.1)] hover:border-[#70b62c] text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0b3470]/[0.08] text-[#0b3470] flex items-center justify-center shrink-0">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-['Poppins',Arial,sans-serif] text-base font-bold text-[#0b3470] m-0 mb-1">
                    {partner.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#0056b3] block mb-1">
                    {partner.sector}
                  </span>
                  <span className="text-[11px] font-bold text-[#70b62c] bg-[#70b62c]/[0.12] py-0.5 px-2.5 rounded-full inline-block">
                    {partner.scale}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
