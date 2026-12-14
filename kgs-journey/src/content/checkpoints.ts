export type Checkpoint = {
  id: number;
  title: string;
  ribbon: string;
  caption: string;
  image: string;
  alt: string;
  icon: string;
  eyebrow: string;
  detailIntro: string;
  detailPoints: string[];
};

export const checkpoints: Checkpoint[] = [
  {
    id: 1,
    title: "Journey Begins",
    ribbon: "Journey Begins",
    caption: "Your first step into a real-world technology career starts here.",
    image: "/scenes/cp01.png",
    alt: "A graduate with a backpack approaches a bright, modern office in Bengaluru.",
    icon: "Compass",
    eyebrow: "A NEW BEGINNING",
    detailIntro:
      "A welcoming introduction to the people, workplace and possibilities that make up the KGS industry experience journey.",
    detailPoints: [
      "Meet the team and discover the Bengaluru workplace.",
      "See how a supported learning journey connects to real industry experience.",
      "Begin with curiosity, practical goals and a clear path forward.",
    ],
  },
  {
    id: 2,
    title: "About KGS",
    ribbon: "About KGS",
    caption:
      "Get to know the team, its work and the experience behind the journey.",
    image: "/scenes/cp02.png",
    alt: "A graduate explores a bright corporate reception and its information screen.",
    icon: "Building2",
    eyebrow: "WHO WE ARE",
    detailIntro:
      "Kaizentrix Global Solutions brings technology teams and opportunities together, with a focus on practical experience and professional growth.",
    detailPoints: [
      "Learn about the organization and the teams behind its technology work.",
      "Explore service areas and the ways people collaborate across projects.",
      "Understand how the KGS journey connects learning with workplace practice.",
    ],
  },
  {
    id: 3,
    title: "Hire · Train · Deploy",
    ribbon: "Hire · Train · Deploy",
    caption:
      "A guided route from selection and training to project experience.",
    image: "/scenes/cp03.png",
    alt: "A recruiter and graduate talk across a desk in a bright interview room.",
    icon: "Handshake",
    eyebrow: "THE JOURNEY FRAMEWORK",
    detailIntro:
      "The journey links selection, structured learning and guided project work so participants can build confidence in stages.",
    detailPoints: [
      "Interview and selection introduce candidates to the role and expectations.",
      "Role-aligned learning builds technical and workplace foundations.",
      "Project experience helps participants apply skills with support from mentors.",
    ],
  },
  {
    id: 4,
    title: "Python Full Stack",
    ribbon: "Python Full Stack",
    caption: "Build complete web applications from interface to data layer.",
    image: "/scenes/cp04.png",
    alt: "A graduate with an identification lanyard codes at a laptop in a bright open office.",
    icon: "Code2",
    eyebrow: "STREAM 01",
    detailIntro:
      "A practical full stack path centered on Python services, modern browser interfaces and the APIs and databases that connect them.",
    detailPoints: [
      "Python and Django for application logic and server-side development.",
      "React and REST APIs for interactive web experiences.",
      "SQL, Docker and delivery fundamentals for building and running applications.",
    ],
  },
  {
    id: 5,
    title: "Java Full Stack",
    ribbon: "Java Full Stack",
    caption:
      "Learn to build dependable services and connected application systems.",
    image: "/scenes/cp05.png",
    alt: "A graduate and colleague review a service architecture on a large monitor.",
    icon: "Coffee",
    eyebrow: "STREAM 02",
    detailIntro:
      "Explore Java application development with a focus on service design, integration and engineering habits used by collaborative teams.",
    detailPoints: [
      "Java and Spring Boot for building application services.",
      "Microservice concepts and API-based integration.",
      "MySQL, containers and Kubernetes concepts for modern deployments.",
    ],
  },
  {
    id: 6,
    title: "AI & ML",
    ribbon: "AI & ML",
    caption:
      "Explore intelligent systems, machine learning and responsible AI workflows.",
    image: "/scenes/cp06.png",
    alt: "A graduate in a modern AI workspace studies a softly glowing neural network.",
    icon: "Brain",
    eyebrow: "STREAM 03",
    detailIntro:
      "Build foundations in machine learning and explore how modern AI systems can be developed, evaluated and put to work.",
    detailPoints: [
      "Python foundations with TensorFlow and PyTorch concepts.",
      "Language model applications, retrieval-augmented generation and AI agents.",
      "MLOps ideas for evaluating and operating AI workflows responsibly.",
    ],
  },
  {
    id: 7,
    title: "Data Engineering",
    ribbon: "Data Engineering",
    caption:
      "Move data through reliable pipelines and turn it into useful insight.",
    image: "/scenes/cp07.png",
    alt: "A graduate explains an illustrated data pipeline on a large office display.",
    icon: "Database",
    eyebrow: "STREAM 04",
    detailIntro:
      "Follow the journey of data from source to usable information, with attention to dependable pipelines and clear visual reporting.",
    detailPoints: [
      "Ingest data from applications, systems and event streams.",
      "Store and process information with SQL, Kafka and Spark concepts.",
      "Make results accessible through warehouse and visualization tools.",
    ],
  },
  {
    id: 8,
    title: "15 Days to Deploy",
    ribbon: "15 Days to Deploy",
    caption:
      "Prepare for client conversations, workplace routines and your next opportunity.",
    image: "/scenes/cp08.png",
    alt: "A graduate presents confidently on a video call in a bright meeting room.",
    icon: "CalendarDays",
    eyebrow: "READY FOR THE NEXT STEP",
    detailIntro:
      "A focused readiness plan helps participants prepare for the professional moments that come with joining a team or meeting a client.",
    detailPoints: [
      "Communication, meetings and workplace readiness.",
      "Resume review and interview practice.",
      "Presentation and client conversation preparation.",
    ],
  },
  {
    id: 9,
    title: "TechTalk & Life",
    ribbon: "TechTalk & Life",
    caption:
      "Keep learning together through talks, events and everyday team life.",
    image: "/scenes/cp09.png",
    alt: "Colleagues gather for a technology talk in a warmly decorated KGS event space.",
    icon: "Mic2",
    eyebrow: "LEARN TOGETHER",
    detailIntro:
      "Learning also happens through shared experiences: hearing from practitioners, celebrating together and building connections with colleagues.",
    detailPoints: [
      "Join knowledge-sharing sessions and industry conversations.",
      "Take part in team events and celebrations.",
      "Build relationships with peers, mentors and speakers.",
    ],
  },
  {
    id: 10,
    title: "Hall of Fame",
    ribbon: "Hall of Fame",
    caption:
      "Recognize meaningful milestones and the people who make them happen.",
    image: "/scenes/cp10.png",
    alt: "A graduate steps into a warmly lit gallery celebrating career milestones.",
    icon: "Trophy",
    eyebrow: "MILESTONES WORTH CELEBRATING",
    detailIntro:
      "The Hall of Fame celebrates verified, consented achievements from the KGS community.",
    detailPoints: [
      "Deployment and direct-hire milestones can be celebrated here.",
      "Only people who have consented and whose details are verified may be featured.",
      "Until approved stories are available, this space stays intentionally welcoming and empty.",
    ],
  },
  {
    id: 11,
    title: "Talent Achievements",
    ribbon: "Talent Achievements",
    caption: "Every new opportunity is a milestone worth celebrating.",
    image: "/scenes/cp11.png",
    alt: "A graduate celebrates an achievement with a raised fist in a bright gallery.",
    icon: "Award",
    eyebrow: "A MOMENT TO CELEBRATE",
    detailIntro:
      "Talent achievements highlight the steps people take as they move from learning into new roles and project experiences.",
    detailPoints: [
      "Illustrative offer and deployment milestones show what the journey can lead to.",
      "Personal stories appear only with consent and verified details.",
      "Your story starts here.",
    ],
  },
  {
    id: 12,
    title: "Global Presence",
    ribbon: "Global Presence",
    caption:
      "A journey that begins in Bengaluru can open doors around the world.",
    image: "/scenes/cp12.png",
    alt: "A graduate looks across a golden-hour skyline as a glowing globe connects India with the world.",
    icon: "Globe2",
    eyebrow: "FROM BENGALURU TO THE WORLD",
    detailIntro:
      "Explore how KGS connects with opportunities and teams across regions, and discover where your own career journey might lead.",
    detailPoints: [
      "See the global outlook represented in the KGS journey.",
      "Regional labels remain placeholders until an approved list is available.",
      "Explore KGS, career opportunities or contact the team to continue.",
    ],
  },
];
