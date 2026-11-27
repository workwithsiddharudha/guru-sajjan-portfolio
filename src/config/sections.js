/**
 * ============================================================================
 * WEBSITE SECTIONS ORDER & VISIBILITY
 * ============================================================================
 * Reorder items in this array to change the order sections appear on the page.
 * Set `enabled: false` on any section to hide it without deleting any code.
 * Set `showInNav: false` if you want a section on the page but not in the top bar.
 */

export const sectionsConfig = [
  {
    id: "home",
    label: "Home",
    enabled: true,
    showInNav: false, // Clicking the brand logo scrolls to Home
  },
  {
    id: "about",
    label: "About",
    enabled: true,
    showInNav: true,
  },
  {
    id: "skills",
    label: "Skills",
    enabled: true,
    showInNav: true,
  },
  {
    id: "projects",
    label: "Projects",
    enabled: true,
    showInNav: true,
  },
  {
    id: "services",
    label: "Services",
    enabled: true,
    showInNav: true,
  },
  {
    id: "experience",
    label: "Experience",
    enabled: true,
    showInNav: true,
  },
  {
    id: "resume",
    label: "Resume",
    enabled: true,
    showInNav: true,
  },
  {
    id: "testimonials",
    label: "Testimonials",
    // Automatically stays hidden in the UI until `src/data/testimonials.js`
    // has at least one genuine testimonial entry!
    enabled: true,
    showInNav: false,
  },
  {
    id: "contact",
    label: "Contact",
    enabled: true,
    showInNav: true,
  },
];
