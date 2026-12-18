import React from "react";
import { Building, UserCheck } from "lucide-react";

export function DeploymentStoriesSection() {
  const stories = [
    {
      name: "Rahul Sharma",
      role: "Full Stack Python & Cloud Engineer",
      client: "InfyStrat Enterprise Client (FinTech)",
      snippet: "Transitioned from engineering graduate to deploying live enterprise microservices within 15 days of program completion.",
      stream: "Python Full Stack",
    },
    {
      name: "Ananya Patel",
      role: "Java Spring Boot Architect",
      client: "StratNex Technology Solutions",
      snippet: "Mastered distributed cloud architectures and was successfully deputed to a Tier-1 global client infrastructure team.",
      stream: "Java Microservices",
    },
    {
      name: "Vikram Singh",
      role: "AI, ML & RAG Specialist",
      client: "GTV Power Systems Tech",
      snippet: "Engineered generative AI retrieval workflows and agentic pipelines now powering live enterprise data systems.",
      stream: "Artificial Intelligence",
    },
  ];

  return (
    <section className="deployment-stories-section" aria-label="Our Deployment Stories">
      <div className="deployment-stories-banner">
        <div className="deployment-stories-banner__content">
          <span className="deployment-stories-banner__eyebrow">KGS SUCCESS METRICS</span>
          <h2 className="deployment-stories-banner__title">OUR DEPLOYMENT STORIES</h2>
          <p className="deployment-stories-banner__subtitle">
            Real stories of graduate engineers successfully deployed into enterprise client projects across global regions.
          </p>
        </div>
      </div>

      <div className="deployment-stories-grid-container">
        <div className="deployment-stories-grid">
          {stories.map((story, index) => (
            <div key={index} className="story-card">
              <div className="story-card__header">
                <div className="story-card__avatar">
                  <UserCheck size={22} />
                </div>
                <div>
                  <h3>{story.name}</h3>
                  <span className="story-card__role">{story.role}</span>
                </div>
              </div>
              <div className="story-card__body">
                <p className="story-card__snippet">"{story.snippet}"</p>
                <div className="story-card__footer">
                  <div className="story-card__client">
                    <Building size={14} />
                    <span>{story.client}</span>
                  </div>
                  <span className="story-card__badge">{story.stream}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
