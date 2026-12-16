/**
 * ============================================================================
 * NAVIGATION & FOOTER CONFIGURATION
 * ============================================================================
 * Edit navigation labels or section IDs here. Each `href` corresponds to an
 * `id` attribute on a section in `Home.tsx`.
 */

export interface NavItem {
  index: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { index: "01", label: "Projects", href: "#projects" },
  { index: "02", label: "Experience", href: "#experience" },
  { index: "03", label: "Research", href: "#research" },
  { index: "04", label: "Skills", href: "#skills" },
  { index: "05", label: "Hobbies", href: "#hobbies" },
];

export const FOOTER_CONFIG = {
  colophonTitle: "Open to research collaborations, AI systems roles, and thoughtful conversations.",
  builtWithNote: "Static React + TypeScript · Swiss Editorial Research Theme",
  targetDomain: "masseinull.github.io",
};
