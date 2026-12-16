/**
 * ============================================================================
 * PROFILE & HERO CONFIGURATION
 * ============================================================================
 * Edit this file to update your name, bio, current status, location,
 * dossier facts, contact email, and social links.
 */

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  kind: "github" | "linkedin" | "email" | "cv" | "website";
}

export interface DossierItem {
  label: string;
  value: string;
  detail?: string;
}

export const PROFILE = {
  // Primary identity
  firstName: "Mohammadhossein",
  preferredName: "Mehrshad",
  lastName: "Arsalan",
  monogram: "MA",
  githubHandle: "@Masseinull",
  domain: "masseinull.github.io",

  // Minimal editorial portrait (stored in `client/public/portrait.webp`)
  // Set `portraitUrl: ""` to hide the photo anytime.
  portraitUrl: "/portrait.webp",
  portraitAlt: "Portrait of Mohammadhossein (Mehrshad) Arsalan",

  // Hero eyebrow and headline copy
  eyebrow: "Hamilton, ON  ·  MSc Computer Science @ McMaster  ·  Co-op @ Ericsson",
  roleTitle: "AI Researcher & Software Systems Engineer",
  headlineLead: "Building interpretable AI",
  headlineEmphasis: "and resilient software systems.",
  bio: "I am an MSc Computer Science candidate at McMaster University (4.0 GPA) and a Service Delivery Intern at Ericsson. My work sits at the intersection of Human-Centered AI, LLM-powered system diagnostics, and evolutionary computation—turning complex research models into usable, reliable engineering tools.",

  // Status indicator in the hero dossier card
  status: {
    active: true,
    label: "Currently on Co-op at Ericsson · Graduating Summer 2027",
  },

  // Primary contact email (used for mailto and one-click copy button)
  // Note: Phone number is intentionally omitted from public HTML for privacy.
  // If you ever wish to display it, add an entry to `dossier` or `socialLinks`.
  email: "arsalm3@mcmaster.ca",
  location: "Hamilton, Ontario, Canada",

  // Structured right-column editorial dossier in the hero
  dossier: [
    {
      label: "Current Role",
      value: "Service Delivery Intern (Integration Engineer)",
      detail: "Ericsson · May 2026 – Present",
    },
    {
      label: "Graduate Study",
      value: "MSc in Computer Science",
      detail: "McMaster University · GPA 4.0 / 4.0",
    },
    {
      label: "Research Focus",
      value: "Human-Centered AI & AIOps",
      detail: "Collaborative Poetry · Automated Log RCA",
    },
    {
      label: "Languages",
      value: "Persian (Native) · English (Fluent)",
      detail: "TOEFL iBT 104",
    },
  ] as DossierItem[],

  // Social and external links (validated by SafeExternalLink)
  socialLinks: [
    {
      label: "GitHub",
      handle: "github.com/Masseinull",
      href: "https://github.com/Masseinull",
      kind: "github",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/mharsln",
      href: "https://www.linkedin.com/in/mharsln/",
      kind: "linkedin",
    },
    {
      label: "Email",
      handle: "arsalm3@mcmaster.ca",
      href: "mailto:arsalm3@mcmaster.ca",
      kind: "email",
    },
  ] as SocialLink[],

  // Optional: place your CV PDF at `client/public/CV.pdf` and set this to `"/CV.pdf"`
  // to display a "Download CV" button in the hero and footer.
  cvDownloadUrl: "" as string,
};
