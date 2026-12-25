import { globalPresence } from "./global";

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
    items: [],
  },
  "2": {
    title: "About KGS",
    items: [],
  },
  "3": {
    title: "Interview · Hire · Train · Deploy / Outsourcing",
    items: [],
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
    ],
  },
  "8": {
    title: "15 Days Countdown to Client / KGS Project Deployment",
    items: [],
  },
  "9": {
    title: "KGS TechTalk Friday & Life at KGS",
    items: [],
  },
  "10": {
    title: "KGS Hall of Fame: Project Deployments",
    items: [],
  },
  "11": {
    title: "Your first project assignment",
    items: [],
  },
  "12": {
    title: "Our Global Presence",
    items: [
      {
        text: `From ${globalPresence.origin} to ${globalPresence.regions.length} regions`,
        children: globalPresence.regions.map((region) => ({ text: region })),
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
