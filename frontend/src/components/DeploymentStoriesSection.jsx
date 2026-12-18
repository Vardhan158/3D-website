import React, { useState } from "react";
import { Building, UserCheck, Play, X, ExternalLink } from "lucide-react";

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
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stories = [
    {
      type: "custom-instagram",
      handle: "@kaizentrix_global_solutions",
      avatar: "/images/LOGO.webp",
      permalink: "https://www.instagram.com/p/Dg7jB2fvf_M/?utm_source=ig_web_copy_link",
      embedUrl: "https://www.instagram.com/p/Dg7jB2fvf_M/embed/",
      caption: "A post shared by Kaizentrix Global Solutions — Successful graduate placement & deployment success story! 🚀",
      stream: "Instagram Post",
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
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="custom-ig-badge-link"
                      title="View in Popup"
                    >
                      <InstagramIcon size={18} />
                    </button>
                  </div>
                  <div
                    onClick={() => setIsModalOpen(true)}
                    className="custom-ig-media-link cursor-pointer"
                  >
                    <div className="custom-ig-thumbnail">
                      <img
                        src="/images/tech-park-panoramic-corporate.webp"
                        alt="Instagram Post Preview"
                        className="custom-ig-thumb-img"
                      />
                      <div className="custom-ig-play-overlay">
                        <div className="custom-ig-play-btn">
                          <Play size={24} fill="white" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="custom-ig-content">
                    <p className="custom-ig-caption">{story.caption}</p>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="custom-ig-cta-btn w-full"
                    >
                      View Post in Popup ▶
                    </button>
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

      {/* Instagram Popup Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="relative bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-[#0b3470] text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-white/10 flex items-center justify-center">
                  <img src="/images/LOGO.webp" alt="KGS" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">Kaizentrix Global Solutions</h4>
                  <span className="text-xs text-white/70">Instagram Post</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-4 bg-slate-50 flex items-center justify-center overflow-auto">
              <div className="w-full aspect-[4/5] max-h-[60vh] rounded-xl overflow-hidden shadow-inner bg-black flex items-center justify-center">
                <iframe
                  src="https://www.instagram.com/p/Dg7jB2fvf_M/embed/"
                  className="w-full h-full border-0"
                  title="Instagram Post"
                  allow="encrypted-media"
                />
              </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
              <a
                href="https://www.instagram.com/p/Dg7jB2fvf_M/?utm_source=ig_web_copy_link"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-[#0b3470] hover:text-[#70b62c] transition-colors"
              >
                Open on Instagram <ExternalLink size={14} />
              </a>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-2 bg-[#0b3470] hover:bg-[#08245c] text-white text-xs font-bold rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
