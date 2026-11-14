export const profile = {
  name: "JAY NAGAVKAR",
  rolePrefix: "AI & Data Science",
  roleItalic: "Engineer",
  location: "Navi Mumbai, India",
  availability: "AVAILABLE FOR WORK",
  github: "https://github.com/Jay-Nagavkar",
  email: "jay.nagavkar@example.com",
  linkedin: "https://linkedin.com/in/jay-nagavkar",
};

export const navLinks = [
  { label: "HOME", href: "#home", id: "home" },
  { label: "ABOUT", href: "#about", id: "about" },
  { label: "SERVICES", href: "#services", id: "services" },
  { label: "PROJECTS", href: "#projects", id: "projects" },
  { label: "LAB", href: "#lab", id: "lab" },
  { label: "CONTACT", href: "#contact", id: "contact" },
];

export const introText =
  "I am an AI & Data Science Engineer pursuing a B.E. in Artificial Intelligence & Data Science alongside the IIT Madras BS in Data Science & Applications. I design and deploy production machine learning systems, real-time computer vision applications, and intelligent decision pipelines. On the product side, I craft responsive full-stack web interfaces that make complex models intuitive and fast to use. I also engineer end-to-end AI workflow automations that connect APIs, messaging channels, and LLMs into reliable business tools.";

export const techStackRows = [
  [
    "Python",
    "PyTorch",
    "TensorFlow",
    "Scikit-Learn",
    "OpenCV",
    "YOLOv5",
    "FastAPI",
    "Flask",
    "LangChain",
    "Gemini API",
  ],
  [
    "React",
    "JavaScript",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Flutter",
    "SQL",
    "PostgreSQL",
    "Supabase",
    "Docker",
  ],
  [
    "Power BI",
    "Pandas",
    "NumPy",
    "Git",
    "GitHub Actions",
    "Pabbly Connect",
    "WhatsApp API",
    "Linux",
    "VS Code",
    "Google Colab",
  ],
];

export const services = [
  {
    index: "01",
    title: "AI & Machine Learning Systems",
    description:
      "End-to-end predictive modeling, NLP pipelines, and LLM-powered backends engineered for accuracy, latency, and clean API integration.",
    bullets: [
      "Custom classification, regression, and anomaly detection models",
      "RAG pipelines & structured LLM orchestration with LangChain and Gemini",
      "Model evaluation, explainability (SHAP/LIME), and drift monitoring",
      "Containerized inference microservices via FastAPI & Docker",
    ],
  },
  {
    index: "02",
    title: "Computer Vision & Edge AI",
    description:
      "Real-time visual perception systems optimized for low-latency inference on edge devices, mobile hardware, and industrial cameras.",
    bullets: [
      "Object detection, tracking, and defect segmentation with YOLOv5 & OpenCV",
      "Model quantization and optimization for offline/edge deployment",
      "Audio-visual assistive feedback and spatial guidance pipelines",
      "Automated dataset curation, augmentation, and labeling workflows",
    ],
  },
  {
    index: "03",
    title: "Full-Stack Web & Frontend UI",
    description:
      "High-craft, responsive web applications and interactive dashboards that bridge machine learning backends with crisp user experiences.",
    bullets: [
      "Modern React & Tailwind CSS interfaces with fluid motion choreography",
      "REST & streaming APIs backed by PostgreSQL and Supabase",
      "Cross-platform mobile experiences built with Flutter",
      "Performance-first architecture with accessible, responsive layouts",
    ],
  },
  {
    index: "04",
    title: "Workflow & Chatbot Automation",
    description:
      "Autonomous multi-step workflows and conversational agents that eliminate manual operations across messaging and cloud tools.",
    bullets: [
      "WhatsApp Business API bots for lead triage, support, and alerts",
      "Webhook-driven orchestration via Pabbly Connect & custom Python workers",
      "Automated document parsing, summarization, and CRM syncing",
      "CI/CD and scheduled reporting pipelines with GitHub Actions",
    ],
  },
  {
    index: "05",
    title: "Data Analytics & Visualization",
    description:
      "Transforming raw operational datasets into decision-ready metrics, interactive BI dashboards, and clear statistical narratives.",
    bullets: [
      "Exploratory data analysis and feature engineering in Pandas & NumPy",
      "Executive Power BI dashboards with drill-down KPI modeling",
      "SQL query optimization and relational schema design in PostgreSQL",
      "Hypothesis testing and reproducible reporting notebooks",
    ],
  },
];

export const projects = [
  {
    index: "01",
    title: "UDYOG sarathi",
    tagline: "Industrial Anomaly & Waste AI",
    description:
      "An intelligent industrial monitoring platform that detects production-line anomalies and classifies material waste streams in real time, helping MSMEs reduce scrap and optimize resource efficiency.",
    mockupType: "laptop",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
  {
    index: "02",
    title: "AAROGYA field",
    tagline: "Offline Rural Healthcare AI",
    description:
      "An offline-first mobile triage assistant designed for community health workers in low-connectivity regions, combining on-device symptom screening with structured patient intake.",
    mockupType: "phone",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
  {
    index: "03",
    title: "BLIND vision",
    tagline: "Real-Time Edge Object Detection",
    description:
      "A low-latency assistive computer vision app powered by YOLOv5 and OpenCV that identifies surrounding obstacles and delivers instant spoken spatial cues on edge hardware.",
    mockupType: "phone",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
  {
    index: "04",
    title: "FAKE NEWS detector",
    tagline: "Explainable NLP Web App",
    description:
      "A full-stack misinformation analysis tool that scores article credibility using fine-tuned NLP classifiers and highlights token-level rationale for transparent verification.",
    mockupType: "laptop",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
];
