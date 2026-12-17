import { globalPresence } from "./global";

export type CheckpointCaption = {
  id: number;
  title: string;
  caption: string;
  durationSeconds: number;
  highlight?: string;
  technologies?: string[];
};

export const checkpoints: CheckpointCaption[] = [
  {
    id: 1,
    durationSeconds: 5,
    title: "Journey Begins",
    caption:
      "Follow a graduate from the first KGS interview to training and a first project.",
    highlight: "Selection to Deputation",
  },
  {
    id: 2,
    durationSeconds: 7,
    title: "About KGS",
    caption:
      "Meet the companies behind KGS and see how their teams work in software, data and AI.",
    highlight: "11+ Years of Group Technology Expertise",
  },
  {
    id: 3,
    durationSeconds: 6,
    title: "Hire · Train · Deploy",
    caption:
      "See how KGS selects candidates, trains them with engineering teams and makes them industry ready.",
    highlight: "Company-Led Talent Model",
  },
  {
    id: 4,
    durationSeconds: 5,
    technologies: ["python", "django", "react", "docker"],
    title: "Python Full Stack",
    caption:
      "Build a web app that takes a customer request from a React form to a Django service.",
    highlight: "Python Web & Cloud Stream",
  },
  {
    id: 5,
    durationSeconds: 5,
    technologies: ["java", "springboot", "react", "docker"],
    title: "Java Full Stack",
    caption:
      "Split an application into services so teams can release updates independently.",
    highlight: "Java Microservices Stream",
  },
  {
    id: 6,
    durationSeconds: 5,
    technologies: ["python", "pytorch", "langchain", "rag"],
    title: "AI & ML",
    caption:
      "Build an assistant that finds answers in company documents and shows where they came from.",
    highlight: "AI & ML Engineering Stream",
  },
  {
    id: 7,
    durationSeconds: 5,
    technologies: ["python", "kafka", "spark", "airflow"],
    title: "Data Engineering",
    caption:
      "Collect live events with Kafka and process them with Spark to produce reliable reports.",
    highlight: "Data Pipeline & Analytics Stream",
  },
  {
    id: 8,
    durationSeconds: 4,
    title: "15 Days to Deploy",
    caption:
      "Practise a client call, write a project update and prepare for your first team meeting.",
    highlight: "Workplace Readiness Glimpse",
  },
  {
    id: 9,
    durationSeconds: 5,
    title: "TechTalk & Life at KGS",
    caption:
      "Learn from industry speakers at monthly TechTalk Fridays and meet colleagues at KGS events.",
    highlight: "Monthly TechTalk Friday Sessions",
  },
  {
    id: 10,
    durationSeconds: 6,
    title: "Hall of Fame",
    caption:
      "These candidates have joined client teams or taken on roles in KGS projects.",
    highlight: "Verified Candidate Deployments",
  },
  {
    id: 11,
    durationSeconds: 6,
    title: "Talent Achievements",
    caption:
      "The graduate receives his first project assignment. Next, he meets the team and reviews his role.",
    highlight: "First Project Assignment Confirmed",
  },
  {
    id: 12,
    durationSeconds: 7,
    title: "Global Presence",
    caption:
      `Based in ${globalPresence.origin}. Connected across ${globalPresence.regions.length} regions.`,
    highlight: "Continuous Innovation, Global Impact",
  },
];
