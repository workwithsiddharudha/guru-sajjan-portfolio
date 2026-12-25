import { sectionsConfig } from "@/config/sections";
import { siteConfig } from "@/config/site";
import { projectsList } from "@/data/projects";
import { testimonialsList } from "@/data/testimonials";

export const publishedProjects = projectsList.filter((p) => !p.isPlaceholder);

// Sections without real content stay hidden (page, navbar and footer alike).
const hasContent = {
  projects: publishedProjects.length > 0,
  resume: siteConfig.resume.isUploaded,
  testimonials: testimonialsList.length > 0,
};

export const visibleSections = sectionsConfig.filter(
  (s) => s.enabled && hasContent[s.id] !== false
);
