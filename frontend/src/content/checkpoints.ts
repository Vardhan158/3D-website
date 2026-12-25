import { globalPresence } from "./global";

export type CheckpointCaption = {
  id: number;
  title: string;
  headline: string;
  headlineEm: string;
  caption: string;
  durationSeconds: number;
  highlight?: string;
  programId?: string;
  technologies?: string[];
};

export const checkpoints: CheckpointCaption[] = [
  {
    id: 1,
    durationSeconds: 5,
    title: "Journey Begins",
    headline: "Experience the Industry",
    headlineEm: "Shape Your Future",
    caption:
      "Follow a graduate from the first KGS interview to training and a first project.",
    highlight: "Selection to Deputation",
  },
  {
    id: 2,
    durationSeconds: 6,
    title: "Interview · Hire · Train · Deploy",
    headline: "Interview, Hire,",
    headlineEm: "Train & Deploy",
    caption:
      "See how KGS interviews and hires candidates, trains them with engineering teams and deploys them to projects.",
    highlight: "Company-Led Talent Model",
  },
  {
    id: 3,
    durationSeconds: 7,
    title: "About KGS",
    headline: "Discover Kaizentrix",
    headlineEm: "Group Expertise",
    caption:
      "Meet the companies behind KGS and see how their teams work in software, data and AI.",
    highlight: "11+ Years of Group Technology Expertise",
  },
  {
    id: 4,
    programId: "python",
    durationSeconds: 5,
    technologies: ["python", "django", "react", "docker"],
    title: "Stream 1: Python Full Stack",
    headline: "Stream 1: Python",
    headlineEm: "Full Stack",
    caption:
      "Build a web app that takes a customer request from a React form to a Django service.",
    highlight: "Stream 1 · Python Full Stack",
  },
  {
    id: 5,
    programId: "java",
    durationSeconds: 5,
    technologies: ["java", "springboot", "react", "docker"],
    title: "Stream 2: Java Full Stack",
    headline: "Stream 2: Java",
    headlineEm: "Microservices",
    caption:
      "Split an application into services so teams can release updates independently.",
    highlight: "Stream 2 · Java Full Stack",
  },
  {
    id: 6,
    programId: "ai-ml",
    durationSeconds: 5,
    technologies: ["python", "pytorch", "langchain", "rag"],
    title: "Stream 3: AI & ML",
    headline: "Stream 3: Artificial",
    headlineEm: "Intelligence & ML",
    caption:
      "Build an assistant that finds answers in company documents and shows where they came from.",
    highlight: "Stream 3 · AI & ML",
  },
  {
    id: 7,
    programId: "data",
    durationSeconds: 5,
    technologies: ["python", "kafka", "spark", "airflow"],
    title: "Stream 4: Data Engineering",
    headline: "Stream 4: Data",
    headlineEm: "Pipelines & Analytics",
    caption:
      "Collect live events with Kafka and process them with Spark to produce reliable reports.",
    highlight: "Stream 4 · Data Engineering",
  },
  {
    id: 8,
    durationSeconds: 6,
    title: "15 Days to Deploy",
    headline: "15 Days to Project",
    headlineEm: "Readiness Milestone",
    caption:
      "Practise a client call, write a project update and prepare for your first team meeting.",
    highlight: "Workplace Readiness Glimpse",
  },
  {
    id: 9,
    durationSeconds: 5,
    title: "TechTalk & Life at KGS",
    headline: "KGS TechTalk Friday",
    headlineEm: "Industry Insights",
    caption:
      "Learn from industry speakers at monthly TechTalk Fridays and meet colleagues at KGS events.",
    highlight: "Monthly TechTalk Friday Sessions",
  },
  {
    id: 10,
    durationSeconds: 9,
    title: "Hall of Fame",
    headline: "KGS Hall of Fame",
    headlineEm: "Deployed Talent",
    caption:
      "These candidates have joined client teams or taken on roles in KGS projects.",
    highlight: "Verified Candidate Deployments",
  },
  {
    id: 11,
    durationSeconds: 6,
    title: "Talent Achievements",
    headline: "First Assignment",
    headlineEm: "Deputation Confirmed",
    caption:
      "The graduate receives his first project assignment. Next, he meets the team and reviews his role.",
    highlight: "First Project Assignment Confirmed",
  },
  {
    id: 12,
    durationSeconds: 7,
    title: "Global Presence",
    headline: "Global Impact",
    headlineEm: "17 Connected Regions",
    caption: `Based in ${globalPresence.origin}. Connected across ${globalPresence.regions.length} regions.`,
    highlight: "Continuous Innovation, Global Impact",
  },
];
