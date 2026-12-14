export type CheckpointDetailItem = {
  text: string;
  children?: CheckpointDetailItem[];
};

export type CheckpointDetails = {
  title: string;
  items: CheckpointDetailItem[];
};

export const checkpointDetails: Record<number, CheckpointDetails> = {
  "1": {
    title: "Journey Begins",
    items: [
      {
        text: "Kaizentrix Global Solutions",
      },
      {
        text: "Experience the Industry, Shape Your Future",
      },
      {
        text: "Hire | Train | Deploy",
      },
      {
        text: "Continuous Innovation, Global Impact",
      },
    ],
  },
  "2": {
    title: "About KGS",
    items: [
      {
        text: "Kaizentrix Global Solutions (KGS) is a global, technology-driven software and product engineering company delivering innovative technology solutions, product development and digital engineering services.",
      },
      {
        text: "KGS brings together technology professionals, emerging talent and experienced industry experts who work on live customer engagements, product engineering initiatives and enterprise technology projects.",
      },
      {
        text: "Our Group's Age: 11+ years of technology expertise and global industry partnerships.",
      },
      {
        text: "Group of companies:",
        children: [
          {
            text: "InfyStrat — IT Services & Solutions (South Africa): Digital & Technology Services · Global Delivery & Consulting · Business & IT Solutions",
          },
          {
            text: "StratNex — IT Services & Solutions (India): IT Services & Managed Services · Cloud, Infrastructure & Security · Application Development & Support",
          },
          {
            text: "GTV Power Pvt. Ltd. — Power & Energy Business: power infrastructure and data centre solutions, 17+ years across India",
          },
        ],
      },
      {
        text: "Core services: Software Development · IT Consulting & Services · Data & Analytics · Cybersecurity · Artificial Intelligence & Machine Learning · Cloud & Infrastructure Solutions",
      },
      {
        text: "Clients: MTN · STANLIB · Standard Bank · Liberty · Nedbank · Old Mutual · MOSIP · Ooredoo · Syngene · AirtelTigo · + many more",
      },
    ],
  },
  "3": {
    title: "Hire · Train · Deploy / Outsourcing",
    items: [
      {
        text: "A company-led model to integrate and deploy high-performing technology teams.",
      },
      {
        text: "Flow: How to Start? → Interview → Selected & Hired → Talent Deployments → Client Projects / In-House Projects",
      },
      {
        text: "Top job roles we hire: Forward Deployed Engineer (FDE) · Full Stack Developer (Python / Java) · AI Integration Engineer · Cloud & DevOps Engineer · Data Engineer · Software Engineer · AI/ML Engineer · Applied AI Engineer · + many more roles",
      },
      {
        text: "CWDP — Corporate Workforce Development Program (Structured Development Pathway): a high-intensity, project-immersive engagement to build enterprise engineering capabilities within KGS.",
        children: [
          {
            text: "Integrated with KGS Engineering Teams",
          },
          {
            text: "End-to-End Project Execution",
          },
          {
            text: "Enterprise Engineering Exposure",
          },
          {
            text: "Deployment to Active Engagements",
          },
        ],
      },
      {
        text: "CSAP — Corporate Skill Accelerator Program (Intensive Career Accelerator): a focused acceleration engagement for KGS-hired talent with prior internship or project experience to enhance delivery readiness.",
        children: [
          {
            text: "Accelerated Project Immersion",
          },
          {
            text: "Applied Skill Enhancement",
          },
          {
            text: "Delivery Readiness",
          },
          {
            text: "Deployment to KGS & Client Projects",
          },
        ],
      },
      {
        text: "Our active products:",
        children: [
          {
            text: "WareHub 360 — Inventory and Warehouse Automation — https://warehub360.kaizentrixglobal.com",
          },
          {
            text: "Kaizen Care — Teleconsultation, Doctor & Patient Management — https://kaizencare.kaizentrixglobal.com",
          },
          {
            text: "Kaizen Defense — Cloud Protection and Cybersecurity — https://kaizendefense.kaizentrixglobal.com",
          },
          {
            text: "Kaizen AI Gateway — Centralized AI Model Integration — https://kaizenaigateway.kaizentrixglobal.com",
          },
          {
            text: "And many more products…",
          },
        ],
      },
    ],
  },
  "4": {
    title: "Python Full Stack (Stream 1 of 4)",
    items: [
      {
        text: "What you get deployed as: Python Full Stack Developer · Python Backend Developer · Django Developer · FastAPI Developer · React.js + Python Full Stack Developer · Python REST API Developer · Python Software Developer · Python Application Developer · Python Automation Engineer",
      },
      {
        text: "Top technologies:",
        children: [
          {
            text: "Frontend: HTML, CSS, JavaScript, React JS",
          },
          {
            text: "Backend: Python, DSA, Django, REST API",
          },
          {
            text: "Database: MySQL, SQL",
          },
          {
            text: "Smart Tools: Generative AI, Git, GitHub, Postman",
          },
          {
            text: "Cloud & Security: AWS, Azure, Google Cloud, Security (IAM, WAF, etc.)",
          },
          {
            text: "CI/CD: Jenkins, GitHub Actions, GitLab CI, Docker, Kubernetes",
          },
          {
            text: "AI-Enabled Development: ChatGPT, Gemini, Hugging Face, LangChain, LlamaIndex",
          },
        ],
      },
      {
        text: "Our partner networks: Cognizant, Capgemini, Tech Mahindra, IBM, Wipro, Cisco, Infosys, TCS, LTIMindtree, Accenture, Adobe, HCLTech, + many more partner networks",
      },
    ],
  },
  "5": {
    title: "Java Full Stack (Stream 2 of 4)",
    items: [
      {
        text: "What you get deployed as: Java Full Stack Developer · Java Backend Developer · Spring Boot Developer · Microservices Developer · Java API Developer · React.js + Java Full Stack Developer · Enterprise Java Application Developer · Java Cloud Application Developer",
      },
      {
        text: "Top technologies:",
        children: [
          {
            text: "Frontend: HTML, CSS, JavaScript, React JS",
          },
          {
            text: "Backend: Java, DSA, JDBC, Servlets, JSP, Spring, Spring MVC, Spring Boot, REST API, Microservices",
          },
          {
            text: "Database: MySQL, SQL",
          },
          {
            text: "Smart Tools: Generative AI, Git, GitHub",
          },
          {
            text: "Cloud & Security: AWS, Azure, Google Cloud, Security (IAM, WAF, etc.)",
          },
          {
            text: "CI/CD: Jenkins, GitHub Actions, GitLab CI, Docker, Kubernetes",
          },
          {
            text: "AI-Enabled Development: OpenAI, Gemini, Hugging Face, LangChain, AI IDE (Cursor, Windsurf)",
          },
        ],
      },
      {
        text: "Our partner networks: IBM, Wipro, Cognizant, Infosys, TCS, Capgemini, LTIMindtree, HCLTech, Cisco, Dell, Adobe, Accenture, Tech Mahindra, + many more partner networks",
      },
    ],
  },
  "6": {
    title: "Artificial Intelligence & Machine Learning (Stream 3 of 4)",
    items: [
      {
        text: "What you get deployed as: AI/ML Engineer · Generative AI Engineer · Machine Learning Engineer · Deep Learning Engineer · NLP Engineer · Computer Vision Engineer · LLM Application Developer · RAG Engineer · AI Automation Engineer · MLOps Engineer · AI Agent Developer · Data Science Engineer",
      },
      {
        text: "Top technologies:",
        children: [
          {
            text: "Foundations: Python, NumPy, pandas, Matplotlib",
          },
          {
            text: "Machine Learning: Supervised Learning, Unsupervised Learning, Evaluation Metrics, Model Deployment",
          },
          {
            text: "Deep Learning & Vision: Neural Networks, TensorFlow, PyTorch, Computer Vision, NLP & LSTM",
          },
          {
            text: "Generative AI & Deployment: LLMs & Prompt Engineering, LangChain & RAG, AI Agents, APIs, Deployment",
          },
          {
            text: "MLOps & Model Lifecycle: MLflow, Kubeflow, DVC, Docker",
          },
          {
            text: "Data Engineering & Feature Engineering: Spark, Kafka, Airflow, pandas, NumPy",
          },
          {
            text: "Responsible AI & AI Security: SHAP, LIME, Guardrails AI, NVIDIA NeMo, OWASP LLM Top 10",
          },
        ],
      },
      {
        text: "Our partner networks: CGI, PwC, Advance Sensing, MHTechIn, UserReady, Hexaware, NatWest Group, J.P. Morgan, Aabsys, Philips, T-Systems, + many more partner networks",
      },
    ],
  },
  "7": {
    title: "Data Engineering (Stream 4 of 4)",
    items: [
      {
        text: "What you get deployed as: Data Engineer · Python Data Engineer · ETL/ELT Developer · Big Data Engineer · Cloud Data Engineer · Azure Data Engineer · AWS Data Engineer · Data Pipeline Developer · Data Warehouse Developer · Analytics Engineer",
      },
      {
        text: "Top technologies:",
        children: [
          {
            text: "Programming & Query Languages: Python, SQL",
          },
          {
            text: "Data Ingestion: APIs, Kafka, NiFi, Airbyte",
          },
          {
            text: "Data Storage & Warehousing: MySQL, Snowflake, BigQuery, Redshift",
          },
          {
            text: "Data Processing & Transformation: Spark, PySpark, pandas, dbt",
          },
          {
            text: "Data Analytics & Visualisation: Power BI, Tableau, Looker, Metabase",
          },
          {
            text: "Cloud & Security: AWS, Azure, Google Cloud, IAM / Security",
          },
          {
            text: "CI/CD for Data & AI-Enabled Development: Jenkins, GitHub Actions, GitLab CI, Airflow, OpenAI, Gemini, Hugging Face, MLflow",
          },
        ],
      },
      {
        text: "Our partner networks: Quantiphi, Tiger Analytics, Fractal, LatentView, Dailyhunt, Teal, FirstHive, Ada, Confluent, MuleSoft, + many more partner networks",
      },
    ],
  },
  "8": {
    title: "15 Days Countdown to Client / KGS Project Deployment",
    items: [
      {
        text: "15 days, many skills. One step closer to your first deputation.",
      },
      {
        text: "Look Ready. Sound Ready. Meet Ready. Work Ready. Grow Ready.",
      },
      {
        text: "A. Body Language — 7-second walk-in: posture, handshake, eye contact, real smile.",
      },
      {
        text: "B. Wardrobe Engineering — 5 pieces, 15 looks: formal vs casual, fit, grooming, rain-ready.",
      },
      {
        text: 'C. Clear Talk & Email — speak clearly, write simple emails, say "No" politely, use Teams properly.',
      },
      {
        text: "D. Outlook & Teams Setup — profile, signature, Out of Office, status and notifications.",
      },
      {
        text: "E. Zoom & Teams Meetings — schedule, agenda, audio check, raise hand, breakouts.",
      },
      {
        text: "F. Looking Good on Camera — eye-level frame, light, right colours, 1-minute update.",
      },
      {
        text: "G. Communities & Network — Teams channels, LinkedIn profile, Bengaluru meetups.",
      },
      {
        text: "H. Stay Safe Online — spot phishing and fake offers, use MFA, never share OTPs.",
      },
      {
        text: "Office Life & Financial Planning Nobody Teaches — CTC vs in-hand, taxation, PF, probation, leave, timesheets, desk manners.",
      },
      {
        text: "Resume Writing & Personal Branding for Your Deployment — Resume Building & ATS Optimization · LinkedIn Profile Optimization · Professional Profile Development · Professional Networking & Visibility · Personal Branding & Career Identity · Career Portfolio & Interview Readiness.",
      },
    ],
  },
  "9": {
    title: "KGS TechTalk Friday & Life at KGS",
    items: [
      {
        text: "KGS TechTalk Friday — Insights from Industry: monthly expert-led technology sessions.",
      },
      {
        text: "Speakers:",
        children: [
          {
            text: "Vivek Sridhar — Chief Technology Officer, Microsoft for Startups",
          },
          {
            text: "Emmanuel R Williams — Director – Architecture, American Express",
          },
          {
            text: "Geo Joseph — Partner Sales Account Manager, Red Hat",
          },
          {
            text: "Amith Ajith — Senior Manager, Datacenter & Cloud, AB InBev",
          },
          {
            text: "Tapas Paul — Senior Engineering Manager, A.P. Moller – Maersk",
          },
          {
            text: "Praveen Balasundar — Founder & Director, Finwisdemy",
          },
          {
            text: "+ many more experts",
          },
        ],
      },
      {
        text: "Beyond the Workplace: Bengaluru Tech Summit · Diwali Celebration @ KGS · Halloween Celebrations · Friday Tech Talks · + many more",
      },
    ],
  },
  "10": {
    title: "KGS Hall of Fame — Deployment & Direct Hires",
    items: [
      {
        text: "Successfully Deployed Through KGS — our deployed talent and KGS direct hires.",
      },
      {
        text: "Profiles appear only with the person's consent and verified details.",
      },
      {
        text: "Outcomes depend on individual performance and project availability.",
      },
    ],
  },
  "11": {
    title: "KGS Hall of Fame — Talent Achievements",
    items: [
      {
        text: "Our Top Talent Pool — additional deployed talent and documented achievements.",
      },
      {
        text: "Profiles appear only with the person's consent and verified details.",
      },
    ],
  },
  "12": {
    title: "Our Global Presence",
    items: [
      {
        text: "Continuous Innovation, Global Impact.",
      },
      {
        text: "Regions (from Bengaluru, India): Canada, USA, Venezuela, United Kingdom, European Union, Greece, Egypt, Nigeria, Kenya, South Africa, Qatar, UAE, Saudi Arabia, Japan, Philippines, Singapore, Australia",
      },
      {
        text: "Contact: Ph +91 91879 80031 · Tel 080-2314 3355 · enquiry@kaizentrixglobal.com · www.kaizentrixglobal.com",
      },
      {
        text: "Address: 100, DC Complex, 80 Feet Rd, Nagarbhavi 1st Stage, Chandra Layout, Vijayanagar, Bengaluru 560040",
      },
    ],
  },
};
