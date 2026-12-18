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
    <section className="featured-deployments-section" aria-label="Featured Deployments">
      <div className="deployment-stories-banner">
        <div className="deployment-stories-banner__content">
          <span className="deployment-stories-banner__eyebrow">ENTERPRISE SCALE</span>
          <h2 className="deployment-stories-banner__title">FEATURED DEPLOYMENTS</h2>
          <p className="deployment-stories-banner__subtitle">
            Core enterprise client domains powered by Kaizentrix Global Solutions talent.
          </p>
        </div>
      </div>

      <div className="featured-deployments-grid-container">
        <div className="featured-deployments-grid">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div key={index} className="featured-card">
                <div className="featured-card__top">
                  <div className="featured-card__icon-wrap">
                    <Icon size={22} />
                  </div>
                  <span className="featured-card__tag">{card.tag}</span>
                </div>
                <h3>{card.title}</h3>
                <span className="featured-card__client">{card.client}</span>
                <p>{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
