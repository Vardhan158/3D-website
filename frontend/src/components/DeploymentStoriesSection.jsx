import React, { useEffect } from "react";
import { Building, UserCheck, Play } from "lucide-react";

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function DeploymentStoriesSection() {
  const stories = [
    {
      type: "custom-instagram",
      handle: "@kaizentrix_global_solutions",
      avatar: "/images/LOGO.webp",
      permalink: "https://www.instagram.com/reel/DgE2nrTPMtT/?utm_source=ig_web_copy_link&hvrq=NTc4MTIwNjQ2YQ==",
      caption: "A post shared by Kaizentrix Global Solutions — Successful graduate placement & deployment stories! 🚀",
      stream: "Instagram Reel",
    },
    {
      type: "card",
      name: "Rahul Sharma",
      role: "Full Stack Python & Cloud Engineer",
      client: "InfyStrat Enterprise Client (FinTech)",
      snippet: "Transitioned from engineering graduate to deploying live enterprise microservices within 15 days of program completion.",
      stream: "Python Full Stack",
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
              className={`story-card ${story.type === "custom-instagram" ? "story-card--custom-ig" : ""}`}
            >
              {story.type === "custom-instagram" ? (
                <div className="custom-ig-card">
                  <div className="custom-ig-header">
                    <div className="custom-ig-avatar-wrap">
                      <img src={story.avatar} alt="KGS" className="custom-ig-avatar" />
                    </div>
                    <div className="custom-ig-meta">
                      <span className="custom-ig-handle">{story.handle}</span>
                      <span className="custom-ig-location">Kaizentrix Global Solutions</span>
                    </div>
                    <a
                      href={story.permalink}
                      target="_blank"
                      rel="noreferrer"
                      className="custom-ig-badge-link"
                      title="View on Instagram"
                    >
                      <InstagramIcon size={18} />
                    </a>
                  </div>
                  <a
                    href={story.permalink}
                    target="_blank"
                    rel="noreferrer"
                    className="custom-ig-media-link"
                  >
                    <div className="custom-ig-thumbnail">
                      <img
                        src="/images/tech-park-panoramic-corporate.webp"
                        alt="Instagram Reel Preview"
                        className="custom-ig-thumb-img"
                      />
                      <div className="custom-ig-play-overlay">
                        <div className="custom-ig-play-btn">
                          <Play size={24} fill="white" />
                        </div>
                      </div>
                    </div>
                  </a>
                  <div className="custom-ig-content">
                    <p className="custom-ig-caption">{story.caption}</p>
                    <a
                      href={story.permalink}
                      target="_blank"
                      rel="noreferrer"
                      className="custom-ig-cta-btn"
                    >
                      Watch Reel on Instagram ↗
                    </a>
                  </div>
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
