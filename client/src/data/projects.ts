/**
 * ============================================================================
 * FEATURED PROJECTS & GITHUB REPOSITORIES
 * ============================================================================
 * Edit, reorder, or append objects to `PROJECTS` to update the Projects section.
 * Set `featured: true` on the single project you want highlighted as the wide
 * lead monograph card at the top of the section.
 */

export type ProjectCategory = "All" | "AI & ML" | "Research & NLP" | "Systems & OOP";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  summary: string;
  metric?: {
    value: string;
    label: string;
  };
  highlights: string[];
  stack: string[];
  repoUrl: string;
  repoLabel?: string;
  statusNote?: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI & ML",
  "Research & NLP",
  "Systems & OOP",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "gp-football-xg",
    index: "P—01",
    title: "Evolving High-xG Attacking Strategies in Football with Genetic Programming",
    subtitle: "Evolutionary Computing · McMaster University",
    period: "Fall 2025",
    category: "AI & ML",
    featured: true,
    summary:
      "A Genetic Programming framework that evolves human-readable decision-tree policies inside the Google Research Football simulator, explicitly optimizing Expected Goals (xG) rather than raw shot volume.",
    metric: {
      value: "~3× xG",
      label: "Improvement over initial random policies",
    },
    highlights: [
      "Encoded ball-carrier policies as compact IF–THEN–ELSE decision trees over spatial and tactical features (ball coordinates, defender/teammate distances, pass counts).",
      "Designed an xG-based fitness function accounting for shot distance, angle, and defensive pressure to discourage speculative long shots.",
      "Applied tournament selection, subtree crossover, Gaussian threshold mutation, and elitism in `academy_3_vs_1_with_keeper`, producing visualizable tactical trees.",
    ],
    stack: [
      "Python",
      "Genetic Programming",
      "Google Research Football",
      "Decision Trees",
      "NumPy",
      "Matplotlib",
      "Graphviz",
    ],
    repoUrl: "https://github.com/Masseinull/Evolve-high-xG-scenarios-using-GP",
    repoLabel: "Masseinull/Evolve-high-xG-scenarios-using-GP",
  },
  {
    id: "bert-rca-logs",
    index: "P—02",
    title: "Automated Root Cause Analysis on System Logs",
    subtitle: "BSc Thesis Research · Shahid Beheshti University",
    period: "Jul 2023 – Feb 2024",
    category: "Research & NLP",
    summary:
      "Fine-tuned `bert-base-uncased` for multi-class AIOps root cause detection on LogHub Hadoop cluster logs (Machine Down, Network Disconnection, Disk Full). Defended with full mark and nominated for Best BSc Project.",
    metric: {
      value: "76% / 82%",
      label: "Validation accuracy (baseline / SMOTE)",
    },
    highlights: [
      "Built an end-to-end log cleaning, parsing, and overlapping 512-token chunking pipeline to preserve context across large Hadoop log files.",
      "Evaluated class weighting, random oversampling, and SMOTE to mitigate severe error-class imbalance in PyTorch (`AdamW` + `CrossEntropyLoss`).",
      "Achieved 70% test accuracy and 76% validation accuracy (up to 82% validation accuracy under SMOTE experiments).",
    ],
    stack: ["Python", "PyTorch", "BERT", "Hugging Face", "SMOTE", "AIOps", "LogHub"],
    repoUrl: "https://github.com/Masseinull/RCA-BSc-thesis-project",
    repoLabel: "Masseinull/RCA-BSc-thesis-project",
  },
  {
    id: "human-ai-poetry",
    index: "P—03",
    title: "Human–AI Collaborative Poetry Studio",
    subtitle: "MSc Thesis Research · McMaster University (Dr. Swati Mishra)",
    period: "Jan 2025 – Present",
    category: "Research & NLP",
    summary:
      "A full-stack research interface designed to study human expressivity, creative agency, and UX during real-time co-writing between poets and language models.",
    metric: {
      value: "MSc Thesis",
      label: "Active Human-Centered AI study",
    },
    highlights: [
      "Engineered a responsive React frontend paired with a Flask REST API delivering real-time model suggestions alongside granular user edits.",
      "Implemented structured prompt/response logging and session management to enable qualitative and quantitative UX evaluation.",
      "Supports controlled human-centered experiments investigating how AI suggestion cadence shapes creative ownership.",
    ],
    stack: ["React.js", "Flask", "REST APIs", "Human-Centered AI", "LLMs", "Python"],
    repoUrl: "https://github.com/Masseinull",
    repoLabel: "GitHub Profile · Active Thesis Research",
    statusNote: "Ongoing MSc Research",
  },
  {
    id: "hybrid-movie-recommender",
    index: "P—04",
    title: "Hybrid Movie Recommendation System",
    subtitle: "Machine Learning Project · Shahid Beheshti University",
    period: "Fall 2022",
    category: "AI & ML",
    summary:
      "Multi-strategy movie recommender built on the IMDB Movies Dataset combining content-based metadata vectorization with user-user collaborative filtering.",
    highlights: [
      "Built a Pandas data pipeline parsing stringified JSON metadata (directors, top-3 cast, genres, and keywords) into structured feature soups.",
      "Applied TF-IDF vectorization and cosine similarity for content matching alongside a user-item rating matrix for collaborative neighbor discovery.",
      "Combined item-based seeding with neighborhood collaborative ranking in a unified hybrid recommendation function.",
    ],
    stack: ["Python", "Pandas", "Scikit-learn", "TF-IDF", "Cosine Similarity", "Jupyter"],
    repoUrl: "https://github.com/Masseinull/Hybrid-movie-recommender",
    repoLabel: "Masseinull/Hybrid-movie-recommender",
  },
  {
    id: "persian-naive-bayes",
    index: "P—05",
    title: "Persian Text Classification with Naive Bayes from Scratch",
    subtitle: "AI & Expert Systems · Shahid Beheshti University",
    period: "Fall 2021",
    category: "Research & NLP",
    summary:
      "A from-scratch Python implementation of a Multinomial Naive Bayes text classifier with Laplace smoothing and a dedicated Persian NLP preprocessing pipeline.",
    highlights: [
      "Implemented core probabilistic training and prediction manually without high-level ML classifier libraries, using add-one Laplace smoothing.",
      "Integrated the `hazm` library for Persian character normalization, word tokenization, and custom stop-word filtering.",
      "Built a custom k-fold cross-validation harness reporting accuracy, precision, recall, and F1-score across five classes.",
    ],
    stack: ["Python", "NLP", "hazm", "Naive Bayes", "K-Fold Validation", "Jupyter"],
    repoUrl: "https://github.com/Masseinull/AI-Course-Final-Project",
    repoLabel: "Masseinull/AI-Course-Final-Project",
  },
  {
    id: "mhkala-oop",
    index: "P—06",
    title: "MHKALA — Object-Oriented E-Commerce & Logistics Engine",
    subtitle: "Advanced Programming · Shahid Beheshti University",
    period: "Spring 2020",
    category: "Systems & OOP",
    summary:
      "A console-based multi-role marketplace and logistics simulation built in pure Java, modeling Admins, Producers, Customers, and vehicle-constrained Transporters.",
    highlights: [
      "Architected a hierarchical product catalog (Foodstuff, Apparel, Electronics) and fleet hierarchy (Motorcycle, Car, Truck) using inheritance and polymorphism.",
      "Modeled full order lifecycles from producer inventory listing and customer checkout to volume-aware transporter dispatch queues.",
      "Built role-specific analytics engines tracking customer spend, producer revenue, and platform-wide sales discounts.",
    ],
    stack: ["Java", "Object-Oriented Design", "Data Structures", "CLI Architecture"],
    repoUrl: "https://github.com/Masseinull/MHkala",
    repoLabel: "Masseinull/MHkala",
  },
  {
    id: "complex-network-sim",
    index: "P—07",
    title: "Complex Network Simulation & Analysis",
    subtitle: "Network Systems Simulation · Shahid Beheshti University",
    period: "2022",
    category: "Systems & OOP",
    summary:
      "Computational simulation and statistical analysis of complex network topologies, connectivity dynamics, and structural graph properties in Python notebooks.",
    highlights: [
      "Modeled synthetic network structures and evaluated structural metrics across repeated simulation runs.",
      "Documented mathematical methodology and empirical observations alongside reproducible Jupyter notebooks.",
    ],
    stack: ["Python", "Jupyter Notebook", "Graph Simulation", "Data Analysis"],
    repoUrl: "https://github.com/Masseinull/Simulating-Complex-Network",
    repoLabel: "Masseinull/Simulating-Complex-Network",
  },
];
