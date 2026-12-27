import React, { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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

export function DeploymentStoryCards({ onSelect }) {
  return images.map((imgSrc, index) => (
    <button
      type="button"
      key={imgSrc}
      onClick={() => onSelect(imgSrc, index)}
      className="flex-[0_0_calc((100%-48px)/3)] max-lg:flex-[0_0_calc((100%-24px)/2)] max-sm:flex-[0_0_100%] [scroll-snap-align:start] bg-white border border-slate-200 rounded-[14px] overflow-hidden aspect-[1/1.12] shadow-[0_6px_20px_rgba(8,36,92,0.06)] flex items-center justify-center p-[8px] cursor-zoom-in"
    >
      <img src={imgSrc} alt={`Deployment Story ${index + 1}`} className="w-full h-full object-contain block rounded-[8px]" />
    </button>
  ));
}

export function DeploymentStoriesSection() {
  const scrollRef = useRef(null);
  const [selectedStory, setSelectedStory] = React.useState(null);

  useEffect(() => {
    const track = scrollRef.current;
    if (!track) return;

    let isPaused = false;

    const handleMouseEnter = () => {
      isPaused = true;
    };
    const handleMouseLeave = () => {
      isPaused = false;
    };

    track.addEventListener("mouseenter", handleMouseEnter);
    track.addEventListener("mouseleave", handleMouseLeave);

    const interval = setInterval(() => {
      if (isPaused || !track) return;
      const scrollAmount = track.clientWidth * 0.8;
      const maxScrollLeft = track.scrollWidth - track.clientWidth;

      if (track.scrollLeft >= maxScrollLeft - 10) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      track.removeEventListener("mouseenter", handleMouseEnter);
      track.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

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
    <section className="relative z-10 w-full bg-white border-t border-slate-200" aria-label="Our Deployment Stories">
      <div className="flex items-center justify-center w-full min-h-[170px] py-[34px] px-[4vw] bg-white box-border">
        <div className="flex flex-col items-center text-center max-w-[800px]">
          <span className="text-[#70b62c] font-['Poppins',Arial,sans-serif] text-[12px] font-bold tracking-[0.14em] uppercase mb-[8px]">
            KGS SUCCESS METRICS
          </span>
          <h2 className="text-[#0b3470] font-['Poppins',Arial,sans-serif] text-[clamp(28px,3.8vw,52px)] font-extrabold tracking-[0.06em] uppercase leading-[1.15] m-0 mb-[12px]">
            OUR DEPLOYMENT STORIES
          </h2>
          <p className="text-[#475569] font-['Poppins',Arial,sans-serif] text-[clamp(14px,1.1vw,17px)] font-normal leading-[1.5] m-0">
            Real stories of graduate engineers successfully deployed into enterprise client projects across global regions.
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] justify-end px-[calc(4vw+4px)] pb-2">
        <a
          href="/success-stories/"
          className="text-sm font-semibold text-[#0056b3] no-underline hover:text-[#08245c] hover:no-underline focus-visible:outline-2"
        >
          View More <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
      <div className="relative w-full max-w-[1240px] mx-auto px-[4vw] mb-16 box-border">
        <button
          type="button"
          onClick={scrollLeft}
          className="absolute top-1/2 -translate-y-1/2 z-10 w-[48px] h-[48px] rounded-full bg-[#0b3470] text-white border-0 cursor-pointer grid place-items-center shadow-[0_8px_24px_rgba(11,52,112,0.25)] transition-all duration-200 hover:bg-[#70b62c] hover:scale-108 left-[12px] max-sm:w-[38px] max-sm:h-[38px]"
          aria-label="Scroll backward"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex gap-[24px] overflow-x-auto [scroll-snap-type:x_mandatory] [scroll-behavior:smooth] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden py-[12px] px-[4px]" ref={scrollRef}>
          <DeploymentStoryCards onSelect={(src, index) => setSelectedStory({ src, index })} />
        </div>

        <button
          type="button"
          onClick={scrollRight}
          className="absolute top-1/2 -translate-y-1/2 z-10 w-[48px] h-[48px] rounded-full bg-[#0b3470] text-white border-0 cursor-pointer grid place-items-center shadow-[0_8px_24px_rgba(11,52,112,0.25)] transition-all duration-200 hover:bg-[#70b62c] hover:scale-108 right-[12px] max-sm:w-[38px] max-sm:h-[38px]"
          aria-label="Scroll forward"
        >
          <ChevronRight size={24} />
        </button>
      </div>
      {selectedStory && (
        <div className="fixed inset-0 z-[1100] grid place-items-center bg-[#061930]/80 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setSelectedStory(null)}>
          <button type="button" aria-label="Close enlarged story" onClick={() => setSelectedStory(null)} className="absolute right-5 top-5 grid size-11 place-items-center rounded-full border-0 bg-white text-[#08245c] shadow-lg">
            <X size={22} />
          </button>
          <img src={selectedStory.src} alt="Enlarged deployment story" className="max-h-[92vh] max-w-[94vw] object-contain" onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </section>
  );
}
