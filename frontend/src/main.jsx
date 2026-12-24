import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/poppins/600.css";
import "./index.css";

const Articles = lazy(() => import("./components/Articles.jsx"));

const pages = {
  "/news-insights": {
    component: Articles,
    collection: "news",
    title: "News & Insights | KGS",
    description: "Explore KGS TechTalk Friday, project preparation and graduate deployment stories.",
  },
  "/blogs": {
    component: Articles,
    collection: "blogs",
    title: "Blogs | KGS",
    description: "Practical KGS engineering guides on full-stack development, machine learning and data engineering.",
  },
  "/success-stories": {
    component: lazy(() => import("./components/SuccessStories.jsx")),
    title: "Success Stories | KGS",
    description: "Explore KGS graduate engineers' deployment stories from enterprise client projects around the world.",
  },
  "/about-us": {
    component: lazy(() => import("./components/AboutUs.jsx")),
    title: "About Us | KGS",
    description: "Kaizentrix Global Solutions, our group of companies and core services.",
  },
  "/programs": {
    component: lazy(() => import("./components/Programs.jsx")),
    title: "Industry Experience Streams | KGS",
    description: "Compare CWDP and CSAP and explore KGS training in Python, Java, AI and machine learning, and data engineering.",
  },
};

const path = window.location.pathname.replace(/\/(index\.html)?$/, "");
const page = pages[path];
const Page = page?.component ?? lazy(() => import("./App.jsx"));
const root = document.getElementById("root");

if (page) {
  document.title = page.title;
  document.querySelector('meta[name="description"]').content = page.description;
  document.body.classList.add("overflow-visible!");
  root.classList.add("overflow-visible!");
} else {
  const hero = document.createElement("link");
  hero.rel = "preload";
  hero.as = "image";
  hero.href = "/images/graduate-journey-hero-corporate.webp";
  document.head.append(hero);
}

createRoot(root).render(
  <StrictMode>
    <Suspense fallback={null}>
      <Page collection={page?.collection} />
    </Suspense>
  </StrictMode>,
);
