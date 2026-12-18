import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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
  const scrollRef = useRef(null);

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

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -scrollRef.current.clientWidth * 0.8, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollRef.current.clientWidth * 0.8, behavior: "smooth" });
    }
  };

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

      <div className="deployment-stories-carousel-container">
        <button
          type="button"
          onClick={scrollLeft}
          className="carousel-btn carousel-btn--left"
          aria-label="Scroll backward"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="deployment-stories-track" ref={scrollRef}>
          {images.map((imgSrc, index) => (
            <div key={index} className="story-image-card">
              <img src={imgSrc} alt={`Deployment Story ${index + 1}`} className="story-image-card__img" />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollRight}
          className="carousel-btn carousel-btn--right"
          aria-label="Scroll forward"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
