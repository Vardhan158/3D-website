import React from "react";
import {
  Code2,
  Server,
  BrainCircuit,
  Database,
  Building2,
  Award,
  Globe,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

export function BelowHeroPage({ setContactOpen }) {
  return (
    <div className="below-hero-page">
      {/* 1. Corporate Overview & Group Companies */}
      <section className="below-section below-section--about">
        <div className="below-container">
          <div className="below-header">
            <span className="below-eyebrow">ABOUT KAIZENTRIX GLOBAL</span>
            <h2>11+ Years of Group Technology & Engineering Leadership</h2>
            <p>
              Kaizentrix Global Solutions (KGS) bridges the gap between academic education and industry-grade software execution through an enterprise company-led talent development model.
            </p>
          </div>

          <div className="group-companies-grid">
            <div className="group-company-card">
              <div className="group-company-icon">
                <Building2 size={28} />
              </div>
              <h3>InfyStrat</h3>
              <p>Software Development, Cloud Solutions & Enterprise Services</p>
            </div>
            <div className="group-company-card">
              <div className="group-company-icon">
                <Award size={28} />
              </div>
              <h3>StratNex</h3>
              <p>Next-Gen Strategic Consulting & Technology Acceleration</p>
            </div>
            <div className="group-company-card">
              <div className="group-company-icon">
                <Globe size={28} />
              </div>
              <h3>GTV Power</h3>
              <p>Energy Systems, Engineering Infrastructure & Power Tech</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Technical Training Streams */}
      <section className="below-section below-section--streams">
        <div className="below-container">
          <div className="below-header">
            <span className="below-eyebrow">SPECIALIZED CURRICULUM STREAMS</span>
            <h2>Four Specialized Engineering Training Pathways</h2>
          </div>

          <div className="streams-grid">
            <div className="stream-card">
              <div className="stream-card__header">
                <Code2 className="stream-icon" size={28} />
                <span className="stream-badge">STREAM 1</span>
              </div>
              <h3>Python Full Stack & Cloud</h3>
              <p>Build web applications taking customer requests from React forms to Django API services and cloud deployments.</p>
              <ul className="stream-tech-pills">
                <li>Python</li>
                <li>Django</li>
                <li>React</li>
                <li>Docker</li>
              </ul>
            </div>

            <div className="stream-card">
              <div className="stream-card__header">
                <Server className="stream-icon" size={28} />
                <span className="stream-badge">STREAM 2</span>
              </div>
              <h3>Java Microservices Floor</h3>
              <p>Architect distributed microservice systems with Spring Boot, enabling independent release and high scalability.</p>
              <ul className="stream-tech-pills">
                <li>Java</li>
                <li>Spring Boot</li>
                <li>React</li>
                <li>Docker</li>
              </ul>
            </div>

            <div className="stream-card">
              <div className="stream-card__header">
                <BrainCircuit className="stream-icon" size={28} />
                <span className="stream-badge">STREAM 3</span>
              </div>
              <h3>Artificial Intelligence & ML</h3>
              <p>Develop AI assistants, retrieval-augmented generation (RAG) systems, and neural network data pipelines.</p>
              <ul className="stream-tech-pills">
                <li>Python</li>
                <li>PyTorch</li>
                <li>LangChain</li>
                <li>RAG & Vector DB</li>
              </ul>
            </div>

            <div className="stream-card">
              <div className="stream-card__header">
                <Database className="stream-icon" size={28} />
                <span className="stream-badge">STREAM 4</span>
              </div>
              <h3>Data Pipelines & Analytics</h3>
              <p>Collect live event streams with Apache Kafka and process streaming data with Apache Spark for reliable reporting.</p>
              <ul className="stream-tech-pills">
                <li>Python</li>
                <li>Apache Kafka</li>
                <li>Apache Spark</li>
                <li>Apache Airflow</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Bottom Call-to-Action Banner */}
      <section className="below-section below-section--cta">
        <div className="below-container">
          <div className="cta-box">
            <h2>Ready to Start Your Career Journey with KGS?</h2>
            <p>Connect with our technology teams or explore student portal resources.</p>
            <div className="cta-buttons">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setContactOpen(true)}
              >
                Contact KGS <ArrowRight size={18} />
              </button>
              <a
                className="btn-secondary"
                href="https://skillmeter.kaizentrixglobal.com"
                target="_blank"
                rel="noreferrer"
              >
                Student Portal <GraduationCap size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
