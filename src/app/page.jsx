import { sectionsConfig } from "@/config/sections";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ResumeSection from "@/components/sections/ResumeSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";
import PortfolioAssistant from "@/components/assistant/PortfolioAssistant";

// Map each section ID from `src/config/sections.js` to its component.
// Changing the order or `enabled` flags in `sections.js` automatically updates the page!
const SECTION_COMPONENTS = {
  home: HeroSection,
  about: AboutSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  services: ServicesSection,
  experience: ExperienceSection,
  resume: ResumeSection,
  testimonials: TestimonialsSection,
  contact: ContactSection,
};

export default function HomePage() {
  return (
    <>
      {sectionsConfig.map((section) => {
        if (!section.enabled) return null;
        const SectionComponent = SECTION_COMPONENTS[section.id];
        if (!SectionComponent) return null;
        return <SectionComponent key={section.id} />;
      })}
      <PortfolioAssistant />
    </>
  );
}
