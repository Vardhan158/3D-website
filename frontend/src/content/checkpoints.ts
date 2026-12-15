import { globalPresence } from "./global";

export type CheckpointCaption = {
  id: number;
  title: string;
  caption: string;
  durationSeconds: number;
  technologies?: [string, string];
};

export const checkpoints: CheckpointCaption[] = [
  {
    id: 1,
    durationSeconds: 5,
    title: "Journey Begins",
    caption:
      "Follow a graduate from the first KGS interview to training and a first project.",
  },
  {
    id: 2,
    durationSeconds: 7,
    title: "About KGS",
    caption:
      "Meet the companies behind KGS and see how their teams work in software, data and AI.",
  },
  {
    id: 3,
    durationSeconds: 6,
    title: "Hire · Train · Deploy",
    caption:
      "See how KGS selects candidates, trains them with engineering teams and matches them to projects.",
  },
  {
    id: 4,
    durationSeconds: 5,
    technologies: ["Django", "React"],
    title: "Python Full Stack",
    caption:
      "Build a web app that takes a customer request from a React form to a Django service.",
  },
  {
    id: 5,
    durationSeconds: 5,
    technologies: ["Spring Boot", "React"],
    title: "Java Full Stack",
    caption:
      "Split an application into services so teams can release updates independently.",
  },
  {
    id: 6,
    durationSeconds: 5,
    technologies: ["LangChain", "RAG"],
    title: "AI & ML",
    caption:
      "Build an assistant that finds answers in company documents and shows where they came from.",
  },
  {
    id: 7,
    durationSeconds: 5,
    technologies: ["Kafka", "Spark"],
    title: "Data Engineering",
    caption:
      "Collect live events with Kafka and process them with Spark to produce reliable reports.",
  },
  {
    id: 8,
    durationSeconds: 4,
    title: "15 Days to Deploy",
    caption:
      "Practise a client call, write a project update and prepare for your first team meeting.",
  },
  {
    id: 9,
    durationSeconds: 5,
    title: "TechTalk & Life at KGS",
    caption:
      "Learn from industry speakers at monthly TechTalk Fridays and meet colleagues at KGS events.",
  },
  {
    id: 10,
    durationSeconds: 6,
    title: "Hall of Fame",
    caption:
      "These candidates have joined client teams or taken on roles in KGS projects.",
  },
  {
    id: 11,
    durationSeconds: 6,
    title: "Talent Achievements",
    caption:
      "The graduate receives his first project assignment. Next, he meets the team and reviews his role.",
  },
  {
    id: 12,
    durationSeconds: 7,
    title: "Global Presence",
    caption:
      `Based in ${globalPresence.origin}. Connected across ${globalPresence.regions.length} regions.`,
  },
];
