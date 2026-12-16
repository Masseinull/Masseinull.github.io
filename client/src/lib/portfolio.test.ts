import { describe, expect, it } from "vitest";
import { isExternalHttpUrl, isSafeHref, sanitizeHref } from "./security";
import { filterProjectsByCategory } from "../components/ProjectsSection";
import { PROJECTS } from "../data/projects";
import { PROFILE } from "../data/profile";
import { HOBBIES } from "../data/hobbies";

describe("URL security helpers", () => {
  it("allows safe https, http, mailto, anchor, and relative paths", () => {
    expect(isSafeHref("https://github.com/Masseinull")).toBe(true);
    expect(isSafeHref("mailto:arsalm3@mcmaster.ca")).toBe(true);
    expect(isSafeHref("#projects")).toBe(true);
    expect(isSafeHref("/CV.pdf")).toBe(true);
  });

  it("blocks dangerous schemes and protocol-relative URLs", () => {
    expect(isSafeHref("javascript:alert(1)")).toBe(false);
    expect(isSafeHref("JAVASCRIPT:void(0)")).toBe(false);
    expect(isSafeHref("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeHref("vbscript:msgbox(1)")).toBe(false);
    expect(isSafeHref("//evil.example.com/phish")).toBe(false);
    expect(isSafeHref("")).toBe(false);
    expect(isSafeHref(undefined)).toBe(false);
  });

  it("sanitizes unsafe URLs to a harmless hash fallback", () => {
    expect(sanitizeHref("javascript:alert(1)")).toBe("#");
    expect(sanitizeHref("  https://github.com/Masseinull  ")).toBe(
      "https://github.com/Masseinull"
    );
  });

  it("distinguishes external HTTP(S) links from anchors and mailto links", () => {
    expect(isExternalHttpUrl("https://github.com/Masseinull")).toBe(true);
    expect(isExternalHttpUrl("mailto:arsalm3@mcmaster.ca")).toBe(false);
    expect(isExternalHttpUrl("#projects")).toBe(false);
  });
});

describe("Project filtering and data integrity", () => {
  it("filters projects accurately by category", () => {
    expect(filterProjectsByCategory(PROJECTS, "All")).toHaveLength(PROJECTS.length);

    const aiProjects = filterProjectsByCategory(PROJECTS, "AI & ML");
    expect(aiProjects.length).toBeGreaterThan(0);
    expect(aiProjects.every((p) => p.category === "AI & ML")).toBe(true);

    const researchProjects = filterProjectsByCategory(PROJECTS, "Research & NLP");
    expect(researchProjects.length).toBeGreaterThan(0);
    expect(researchProjects.every((p) => p.category === "Research & NLP")).toBe(true);

    const systemsProjects = filterProjectsByCategory(PROJECTS, "Systems & OOP");
    expect(systemsProjects.length).toBeGreaterThan(0);
    expect(systemsProjects.every((p) => p.category === "Systems & OOP")).toBe(true);
  });

  it("ensures every project and profile link is safe and well-formed", () => {
    for (const project of PROJECTS) {
      expect(isSafeHref(project.repoUrl)).toBe(true);
      expect(project.repoUrl.startsWith("https://github.com/Masseinull")).toBe(true);
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.stack.length).toBeGreaterThan(0);
    }

    for (const link of PROFILE.socialLinks) {
      expect(isSafeHref(link.href)).toBe(true);
    }
  });

  it("provides structured editable hobby templates", () => {
    expect(HOBBIES.length).toBeGreaterThanOrEqual(4);
    for (const card of HOBBIES) {
      expect(card.title.trim().length).toBeGreaterThan(0);
      expect(card.items.length).toBeGreaterThan(0);
    }
  });
});
