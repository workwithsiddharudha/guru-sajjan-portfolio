/**
 * ============================================================================
 * PROJECTS DATA (EDITABLE SAMPLE PLACEHOLDERS)
 * ============================================================================
 * HOW TO ADD YOUR OWN PROJECTS:
 * 1. Replace any placeholder entry below with your real project details.
 * 2. Change `isPlaceholder: false` once you put in your real project.
 * 3. Add a screenshot to `public/images/projects/your-project.png` and set
 *    `image: "/images/projects/your-project.png"`.
 * 4. Fill in `githubUrl` and `liveUrl` (or leave "" if private/not deployed).
 */

export const projectCategories = [
  { id: "all", label: "All" },
  { id: "web-app", label: "Web Apps" },
  { id: "ui-ux", label: "UI/UX & Landing Pages" },
  { id: "ai", label: "AI Integration" },
  { id: "college-hackathon", label: "College & Hackathon" },
];

export const projectsList = [
  {
    id: "sample-project-1",
    isPlaceholder: true,
    badge: "Sample Placeholder · Full-Stack",
    title: "[Sample] Modern Business & Service Web Platform",
    category: "web-app",
    year: "Replace with Year",
    description:
      "Placeholder card showing how a real full-stack web application will be presented—covering clean UI architecture, database integration, and responsive performance.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Node.js", "MongoDB"],
    image: "", // Add path like "/images/projects/project-1.png"
    accentTone: "blue",
    githubUrl: "", // Add your repo URL when ready
    liveUrl: "", // Add your live URL when ready
  },
  {
    id: "sample-project-2",
    isPlaceholder: true,
    badge: "Sample Placeholder · AI Web App",
    title: "[Sample] AI-Assisted Workflow & Study Companion",
    category: "ai",
    year: "Replace with Year",
    description:
      "Placeholder card for an AI-powered web application using secure server-side API integration, structured prompts, and a distraction-free user interface.",
    technologies: ["Python", "Django", "JavaScript", "SQLite", "AI API"],
    image: "",
    accentTone: "slate",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "sample-project-3",
    isPlaceholder: true,
    badge: "Sample Placeholder · Hackathon / Team",
    title: "[Sample] Hackathon Collaborative Prototype",
    category: "college-hackathon",
    year: "Replace with Year",
    description:
      "Placeholder card reserved for a completed or ongoing college, team, or hackathon project—highlighting teamwork, rapid prototyping, and problem solving.",
    technologies: ["HTML", "CSS", "JavaScript", "MySQL", "GitHub"],
    image: "",
    accentTone: "zinc",
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "sample-project-4",
    isPlaceholder: true,
    badge: "Sample Placeholder · UI/UX",
    title: "[Sample] Conversion-Focused Product Landing Page",
    category: "ui-ux",
    year: "Replace with Year",
    description:
      "Placeholder card demonstrating clean typography, strong visual hierarchy, subtle motion, and mobile-first design for a brand or product launch.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    image: "",
    accentTone: "blue",
    githubUrl: "",
    liveUrl: "",
  },
];
