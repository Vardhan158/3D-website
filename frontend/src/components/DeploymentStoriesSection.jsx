import React, { useEffect } from "react";
import { Building, UserCheck } from "lucide-react";

export function DeploymentStoriesSection() {
  useEffect(() => {
    if (!window.instgrm) {
      const script = document.createElement("script");
      script.async = true;
      script.src = "//www.instagram.com/embed.js";
      document.body.appendChild(script);
    } else {
      window.instgrm.Embeds.process();
    }
  }, []);

  const stories = [
    {
      type: "instagram",
      permalink: "https://www.instagram.com/reel/DgE2nrTPMtT/",
      stream: "Python Full Stack",
    },
    {
      type: "card",
      name: "Ananya Patel",
      role: "Java Spring Boot Architect",
      client: "StratNex Technology Solutions",
      snippet: "Mastered distributed cloud architectures and was successfully deputed to a Tier-1 global client infrastructure team.",
      stream: "Java Microservices",
    },
    {
      type: "card",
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
            <div
              key={index}
              className={`story-card ${story.type === "instagram" ? "story-card--instagram" : ""}`}
            >
              {story.type === "instagram" ? (
                <div className="instagram-embed-wrapper">
                  <blockquote
                    className="instagram-media"
                    data-instgrm-captioned
                    data-instgrm-permalink={`${story.permalink}?utm_source=ig_embed&amp;utm_campaign=loading`}
                    data-instgrm-version="14"
                    style={{
                      background: "#FFF",
                      border: 0,
                      borderRadius: "12px",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
                      margin: "0 auto",
                      maxWidth: "540px",
                      minWidth: "280px",
                      padding: 0,
                      width: "100%",
                    }}
                  >
                    <div style={{ padding: "16px" }}>
                      <a
                        href={story.permalink}
                        style={{
                          background: "#FFFFFF",
                          lineHeight: 0,
                          padding: "0 0",
                          textAlign: "center",
                          textDecoration: "none",
                          width: "100%",
                          display: "block",
                        }}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View this post on Instagram on Kaizentrix Global Solutions
                      </a>
                    </div>
                  </blockquote>
                </div>
              ) : (
                <>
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
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
