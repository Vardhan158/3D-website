import React from "react";
import { Building, UserCheck } from "lucide-react";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import img4 from "../assets/img4.png";
import img5 from "../assets/img5.png";
import img6 from "../assets/img6.png";
import img7 from "../assets/img7.png";
import img8 from "../assets/img8.png";
import img9 from "../assets/img9.png";
import img10 from "../assets/img10.png";
import img11 from "../assets/img11.png";
import img12 from "../assets/img12.png";
import img13 from "../assets/img13.png";
import img14 from "../assets/img14.png";
import img15 from "../assets/img15.png";

export function DeploymentStoriesSection() {
  const stories = [
    {
      name: "Aarav Sharma",
      role: "Enterprise Full Stack Developer",
      client: "InfyStrat Global Technologies",
      snippet: "Successfully completed KGS 15-day deployment program and integrated seamlessly into core cloud infrastructure teams.",
      stream: "Full Stack",
      image: img1,
    },
    {
      name: "Rahul Sharma",
      role: "Full Stack Python & Cloud Engineer",
      client: "InfyStrat Enterprise Client (FinTech)",
      snippet: "Transitioned from engineering graduate to deploying live enterprise microservices within 15 days of program completion.",
      stream: "Python Full Stack",
      image: img2,
    },
    {
      name: "Ananya Patel",
      role: "Java Spring Boot Architect",
      client: "StratNex Technology Solutions",
      snippet: "Mastered distributed cloud architectures and was successfully deputed to a Tier-1 global client infrastructure team.",
      stream: "Java Microservices",
      image: img3,
    },
    {
      name: "Vikram Singh",
      role: "AI, ML & RAG Specialist",
      client: "GTV Power Systems Tech",
      snippet: "Engineered generative AI retrieval workflows and agentic pipelines now powering live enterprise data systems.",
      stream: "Artificial Intelligence",
      image: img4,
    },
    {
      name: "Priya Nair",
      role: "Data Pipeline & Spark Engineer",
      client: "InfyStrat Analytics Core",
      snippet: "Built high-throughput Apache Kafka event streaming pipelines processing millions of real-time transactions.",
      stream: "Data Engineering",
      image: img5,
    },
    {
      name: "Karan Mehta",
      role: "React & Django Developer",
      client: "StratNex Cloud Solutions",
      snippet: "Delivered scalable reactive web interfaces backed by robust Django REST APIs deployed via Docker containers.",
      stream: "Python Full Stack",
      image: img6,
    },
    {
      name: "Neha Gupta",
      role: "Enterprise Java Developer",
      client: "InfyStrat Core Banking",
      snippet: "Optimized multi-tenant Spring Boot microservices reducing API latency by 45% for global users.",
      stream: "Java Microservices",
      image: img7,
    },
    {
      name: "Aditya Verma",
      role: "GenAI & LLM Integration Lead",
      client: "GTV Power Tech Labs",
      snippet: "Integrated fine-tuned open-source LLMs with local vector databases for secure enterprise knowledge extraction.",
      stream: "Artificial Intelligence",
      image: img8,
    },
    {
      name: "Divya Ramesh",
      role: "Cloud DevOps Specialist",
      client: "StratNex Infra Team",
      snippet: "Automated AWS CI/CD deployment pipelines ensuring zero-downtime releases for core financial products.",
      stream: "Cloud & DevOps",
      image: img9,
    },
    {
      name: "Manish Kumar",
      role: "Full Stack Software Engineer",
      client: "InfyStrat Global Systems",
      snippet: "Successfully completed rigorous 15-day deployment training and joined enterprise client engineering unit.",
      stream: "Full Stack",
      image: img10,
    },
    {
      name: "Sneha Roy",
      role: "Data Analytics Engineer",
      client: "StratNex BI Group",
      snippet: "Developed automated Apache Airflow data ingestion DAGs feeding real-time executive reporting dashboards.",
      stream: "Data Engineering",
      image: img11,
    },
    {
      name: "Rohan Das",
      role: "Spring Cloud Microservices Dev",
      client: "InfyStrat Digital",
      snippet: "Implemented OAuth2 security and service discovery across distributed enterprise microservice clusters.",
      stream: "Java Microservices",
      image: img12,
    },
    {
      name: "Pooja Kulkarni",
      role: "AI Agentic Workflow Developer",
      client: "GTV Power Systems",
      snippet: "Built autonomous multi-turn agentic task runners leveraging on-device LLMs and tool execution.",
      stream: "Artificial Intelligence",
      image: img13,
    },
    {
      name: "Akash Nair",
      role: "React Frontend Specialist",
      client: "StratNex Interactive",
      snippet: "Crafted high-performance responsive web applications using modern Tailwind CSS and React component architectures.",
      stream: "Frontend Engineering",
      image: img14,
    },
    {
      name: "Deepika Joshi",
      role: "Cloud Solutions Architect",
      client: "InfyStrat Cloud Core",
      snippet: "Designed secure multi-region cloud environments ensuring strict compliance and fault tolerance.",
      stream: "Cloud Architecture",
      image: img15,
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
                <div
                  className="story-card__avatar-img-wrap"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={story.image}
                    alt={story.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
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
