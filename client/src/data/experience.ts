/**
 * ============================================================================
 * EXPERIENCE, RESEARCH, EDUCATION & SKILLS CONFIGURATION
 * ============================================================================
 * Edit these arrays to add new jobs, publications, degrees, courses, or skills.
 */

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "Industry" | "Teaching";
  bullets: string[];
}

export interface ResearchItem {
  role: string;
  title: string;
  institution: string;
  supervisor: string;
  period: string;
  badge: string;
  bullets: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  notes: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  description: string;
  items: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Service Delivery Intern (Integration Engineer)",
    organization: "Ericsson",
    location: "Canada · Co-op",
    period: "May 2026 – Present",
    type: "Industry",
    bullets: [
      "Contributing to the Smart Error Detection (SED) chatbot to automate log analysis and accelerate root-cause identification across service delivery workflows.",
      "Integrating LLM-based reasoning components with backend services to surface actionable diagnostics from complex system errors.",
    ],
  },
  {
    role: "Teaching Assistant",
    organization: "McMaster University",
    location: "Hamilton, ON",
    period: "Jan 2025 – Apr 2026",
    type: "Teaching",
    bullets: [
      "Supported undergraduate labs, office hours, and grading across Algorithms and Software Design, Intro to Software Development (Java-focused), Applied Cryptography, and Computer Security and Network.",
    ],
  },
  {
    role: "Head TA / Teaching Assistant",
    organization: "Shahid Beheshti University",
    location: "Tehran, Iran",
    period: "Feb 2021 – Feb 2024",
    type: "Teaching",
    bullets: [
      "Served as Head TA for Computer Architecture and Digital Logic, coordinating teaching staff, assignments, and review sessions.",
      "Assisted instruction for Operating Systems, Principles of Compiler Design, Algorithms, Artificial Intelligence, and Advanced Programming (Java-focused).",
    ],
  },
];

export const RESEARCH: ResearchItem[] = [
  {
    role: "Research Assistant — MSc Thesis",
    title: "Human–AI Collaborative Poetry",
    institution: "McMaster University",
    supervisor: "Supervised by Dr. Swati Mishra",
    period: "Jan 2025 – Present",
    badge: "MSc Thesis · Active",
    bullets: [
      "Implemented a full-stack interface for human–AI collaborative poetry using Flask (API) and React (frontend) supporting real-time model suggestions and granular user edits.",
      "Added structured prompt/response logging and session management to enable systematic evaluation of expressivity and user experience.",
    ],
  },
  {
    role: "Undergraduate Thesis Researcher — BSc Thesis",
    title: "Automated Root Cause Analysis on System Logs",
    institution: "Shahid Beheshti University",
    supervisor: "Supervised by Dr. Hamed Malek",
    period: "Jul 2023 – Feb 2024",
    badge: "Full Mark · Best BSc Nominee",
    bullets: [
      "Fine-tuned BERT to classify root causes from Hadoop system logs with a custom parsing, chunking, and class-balancing pipeline.",
      "Defended with full mark and nominated for Best BSc Project in the Computer Science and Engineering department.",
    ],
    linkUrl: "https://github.com/Masseinull/RCA-BSc-thesis-project",
    linkLabel: "View Thesis Repository",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "MSc in Computer Science",
    institution: "McMaster University",
    location: "Hamilton, Canada",
    period: "Jan 2025 – Present",
    gpa: "4.0 / 4.0",
    notes: "Expected to graduate Summer 2027 · Currently on Co-op",
  },
  {
    degree: "BSc in Computer Science and Engineering",
    institution: "Shahid Beheshti University",
    location: "Tehran, Iran",
    period: "Sep 2019 – Feb 2024",
    gpa: "3.80 / 4.0 (17.74 / 20)",
    notes: "Top-10 in 2019’s graduating class",
  },
];

export const COURSEWORK: string[] = [
  "Introduction to Machine Learning",
  "Human-Centered AI",
  "Data Structures and Algorithms",
  "Social and Collaborative Computing",
  "Evolutionary Computing",
  "Applied Cryptography",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: "01",
    title: "Languages",
    description: "Core languages used across systems engineering, ML research, and web development.",
    items: ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL"],
  },
  {
    index: "02",
    title: "Frameworks, Data & Cloud",
    description: "Full-stack interfaces, API services, relational/document stores, and container orchestration.",
    items: [
      "React.js",
      "Node.js",
      "Express",
      "Flask",
      "REST APIs",
      "MongoDB",
      "Oracle",
      "Docker",
      "AWS",
      "Kubernetes",
    ],
  },
  {
    index: "03",
    title: "AI, Research & Craft",
    description: "Specialized tooling and domains spanning Human-Centered AI, NLP, and evolutionary search.",
    items: [
      "Human-Centered AI (HCAI)",
      "Machine Learning",
      "Genetic Programming",
      "Hugging Face",
      "PyTorch",
      "Git",
      "LaTeX",
    ],
  },
];
