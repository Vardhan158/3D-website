import React from "react";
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
  const images = [
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
    img7,
    img8,
    img9,
    img10,
    img11,
    img12,
    img13,
    img14,
    img15,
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
          {images.map((imgSrc, index) => (
            <div key={index} className="story-image-card">
              <img src={imgSrc} alt={`Deployment Story ${index + 1}`} className="story-image-card__img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
