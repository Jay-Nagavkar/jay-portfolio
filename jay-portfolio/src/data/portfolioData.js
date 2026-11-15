export const profile = {
  name: "JAY NAGAVKAR",
  fullName: "Jay Jagdish Nagavkar",
  rolePrefix: "AI/ML & Data Science",
  roleItalic: "Engineer",
  tagline:
    "AI/ML & Data Science Student | Software Developer | Automation | Data Analytics",
  location: "Airoli, Navi Mumbai, India",
  availability: "AVAILABLE FOR WORK",
  email: "jay.nagavkar@gmail.com",
  phone: "+91 9321922832",
  github: "https://github.com/Jay-Nagavkar",
  linkedin: "https://linkedin.com/in/", // update with profile slug later
  leetcode: "https://leetcode.com/", // update with profile slug later
  clientSite: "https://pvnp-eng.com",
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
  "Final-year B.E. AI & Data Science student at University of Mumbai (CGPA 8.31) and BS Data Science candidate at IIT Madras. I build production backend systems, on-device Android ML apps, responsive frontend interfaces, and GenAI automation pipelines—from a 47-API FastAPI + MediaPipe fitness PWA to real-time YOLOv5 computer vision tools.";

export const education = [
  {
    degree: "B.E. in Artificial Intelligence & Data Science",
    institution:
      "A. C. Patil College of Engineering, Navi Mumbai (University of Mumbai)",
    meta: "CGPA: 8.31",
    period: "Jul 2023 – Jul 2027",
  },
  {
    degree: "B.Sc. in Data Science & Applications (Online)",
    institution: "IIT Madras",
    meta: "Diploma Level (Flexible up to M.Tech)",
    period: "Ongoing",
  },
];

export const experience = [
  {
    role: "Software Developer Intern (Frontend)",
    company: "Jio Platforms Limited",
    period: "Oct 2026 – Dec 2026",
    description:
      "Developing responsive web interfaces and reusable UI components with HTML, CSS, JavaScript, React, Angular, Node.js, and collaborative Git workflows.",
  },
  {
    role: "Automation Engineer Intern (Gen AI)",
    company: "HolisticLifeLearn",
    period: "Dec 2025 – Feb 2026",
    description:
      "Architected multi-platform lead automation pipelines connecting Meta Lead Ads (Facebook & Instagram), Pabbly Connect, Google Drive, OpenAI APIs, and webhooks for real-time routing and notifications.",
  },
  {
    role: "Data Analytics Intern",
    company: "Imarticus Learning",
    period: "June 2026",
    description:
      "Built end-to-end SQL, Python (Pandas, NumPy), and interactive Power BI analytics pipelines to clean datasets and visualize KPIs.",
  },
];

export const techStackRows = [
  [
    "Python",
    "PyTorch",
    "TensorFlow",
    "TensorFlow Lite",
    "Scikit-learn",
    "YOLOv5",
    "OpenCV",
    "MediaPipe",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
  ],
  [
    "JavaScript",
    "React",
    "Angular",
    "Node.js",
    "FastAPI",
    "Flask",
    "Kotlin",
    "Android Studio",
    "WebAssembly",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ],
  [
    "SQL",
    "SQLite",
    "SQLAlchemy",
    "Supabase",
    "IndexedDB",
    "Docker",
    "AWS",
    "Power BI",
    "Tableau",
    "Git",
    "Pabbly Connect",
    "n8n",
    "OpenAI API",
  ],
];

export const services = [
  {
    index: "01",
    title: "AI & On-Device Computer Vision",
    description:
      "Real-time edge ML models with YOLOv5, TensorFlow Lite, MediaPipe, and OpenCV achieving 92%–94.5% accuracy and sub-150ms latency.",
    bullets: [
      "YOLOv5 & TensorFlow Lite quantization for mobile/edge hardware",
      "MediaPipe 33-landmark pose & fitness inference in WebAssembly",
      "OpenCV real-time video pipelines with <150ms audio feedback",
      "Offline-first on-device diagnostics with zero video egress",
    ],
  },
  {
    index: "02",
    title: "Backend Systems & REST APIs",
    description:
      "Scalable FastAPI, Flask, and Node.js services backed by SQLite, SQLAlchemy, Supabase, and Dockerized deployments.",
    bullets: [
      "High-throughput REST APIs with FastAPI, Pydantic, and Flask",
      "Relational modeling with SQLite, SQLAlchemy ORM, and Supabase",
      "Role-based access control (RBAC) & integrity verification gates",
      "Single-container Docker packaging and cloud deployment",
    ],
  },
  {
    index: "03",
    title: "Frontend & Interactive Web UI",
    description:
      "Responsive, component-driven web applications and PWAs built with React, Angular, modern JavaScript, and Tailwind CSS.",
    bullets: [
      "Offline-first PWAs with Service Workers and IndexedDB sync",
      "Reusable UI component systems in React, Angular, and Tailwind CSS",
      "Fluid motion choreography with GSAP, ScrollTrigger, and Canvas 2D",
      "Accessible, zero-overflow responsive layouts across viewports",
    ],
  },
  {
    index: "04",
    title: "GenAI & Workflow Automation",
    description:
      "End-to-end Meta Lead Ads, OpenAI API, webhook, Pabbly Connect, and n8n pipelines eliminating manual lead and data ops.",
    bullets: [
      "Meta Lead Ads (Facebook & Instagram) real-time webhook routing",
      "OpenAI API enrichment, classification, and automated responses",
      "Multi-step orchestration via Pabbly Connect, n8n, and Google Drive",
      "Automated CRM syncing and instant team notifications",
    ],
  },
  {
    index: "05",
    title: "Data Analytics & Dashboards",
    description:
      "SQL + Python data cleaning and interactive Power BI / Tableau reporting for clear KPI decision-making.",
    bullets: [
      "Data wrangling and exploratory analysis with Pandas & NumPy",
      "Interactive Power BI and Tableau executive KPI dashboards",
      "Statistical visualization with Matplotlib and Seaborn",
      "End-to-end SQL querying and pipeline automation",
    ],
  },
];

export const projects = [
  {
    index: "01",
    title: "KHEL setu",
    subtitle: "Offline-First AI Fitness PWA",
    mockupType: "phone",
    metrics:
      "5.7 MB MediaPipe Model • 47 REST APIs • 24 SQLite Tables • K=10 Anonymity",
    stack: [
      "JavaScript",
      "MediaPipe",
      "WebAssembly",
      "FastAPI",
      "SQLite",
      "IndexedDB",
      "Docker",
    ],
    description:
      "Installable campus PWA running a 30-second on-device camera fitness test (33 body landmarks) with zero video leaving the phone, Service Worker + IndexedDB append-only sync, Integrity Gate verification, and a single-container FastAPI backend.",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
  {
    index: "02",
    title: "BLIND vision",
    subtitle: "AI Object Detection for Visually Impaired",
    mockupType: "phone",
    metrics: "92% Accuracy • 30+ FPS • <150ms Audio Latency",
    stack: [
      "Kotlin",
      "Android Studio",
      "YOLOv5",
      "TensorFlow Lite",
      "TTS",
    ],
    description:
      "Real-time Android assistive app combining YOLOv5 and TensorFlow Lite with low-latency Text-to-Speech feedback for accessible, zero-cost object recognition.",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
  {
    index: "03",
    title: "CROP disease AI",
    subtitle: "Offline Agricultural Diagnostics App",
    mockupType: "phone",
    metrics: "94.5% Accuracy • 60% Smaller Model • <100ms Inference",
    stack: [
      "Kotlin",
      "Python",
      "TensorFlow",
      "TFLite",
      "Android Studio",
    ],
    description:
      "Offline Android app embedding quantized TFLite models on-device for instant leaf disease classification and actionable treatment guidance without internet access.",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "",
  },
  {
    index: "04",
    title: "TREKKING & pvnp-eng",
    subtitle: "Full-Stack Platform & Client Web Delivery",
    mockupType: "laptop",
    metrics: "Werkzeug RBAC • SQLAlchemy ORM • Live SEO Deployment",
    stack: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "Hostinger AI",
      "SEO",
      "DNS",
    ],
    description:
      "Full-stack IIT Madras trekking management platform with role-based authentication and itinerary bookings, alongside the live corporate engineering site pvnp-eng.com.",
    githubUrl: "https://github.com/Jay-Nagavkar",
    liveUrl: "https://pvnp-eng.com",
  },
];

export const certifications = [
  "Google Data Analytics Professional Certificate — Coursera",
  "Deep Learning Bootcamp: PyTorch, TensorFlow & Deployment — Udemy",
  "Algorithms Specialization — Stanford University (Coursera)",
  "Crash Course on Python — Google",
  "Data Science — Acmegrade, Mumbai",
  "NPTEL: Demystifying Networking & Intro to Algorithms and Analysis",
];

export const leadership = [
  "President — Student's Hub of AI & DS (SHAIDS), ACPCE",
  "Hackathon Lead — Codeamble 2026 (24-hr National Level Hackathon)",
  "Tech Team Co-Lead — HackUP 2026 Hackathon",
  "Innovation Coordinator — Institute Innovation Council (IIC), ACPCE",
  "Technical Core Member — Vectors Institute Technical Fest",
  "AI Automations Workshop Instructor (SE/TE) & Badminton Head (2025–2026)",
];
