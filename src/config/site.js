/**
 * ============================================================================
 * SITE CONFIGURATION — EDIT YOUR PERSONAL DETAILS HERE
 * ============================================================================
 * This is the single place to update your name, bio, social links, resume,
 * WhatsApp toggle, and optional features. You do NOT need to touch component
 * code just to update your profile!
 */

export const siteConfig = {
  // --- Identity & Branding ---
  brandName: "GURU SAJJAN.",
  fullName: "Guru Sajjan",
  role: "Web Developer and Freelancer",
  tagline:
    "Building modern digital experiences through creative design and development.",
  domain: "gurusajjan.in",
  siteUrl: "https://gurusajjan.in",

  // --- Availability & Location ---
  availability: {
    badge: "Open to Freelance, Internships & Remote Roles",
    detail:
      "Available for part-time freelance projects alongside college, internships, placements, and remote collaborations.",
    location: "Karnataka, India",
  },

  // --- Education ---
  education: {
    degree: "B.E. Computer Science Engineering",
    institution: "Basaveshwar Engineering College",
    expectedGraduation: "2028",
    summary:
      "Undergraduate Computer Science Engineering student focused on full-stack web development, UI/UX craft, and AI-assisted applications.",
  },

  // --- Profile Photo ---
  // To add your photo:
  // 1. Place your image inside `public/images/profile.jpg` (or `.png` / `.webp`)
  // 2. Set `photoPath: "/images/profile.jpg"` and `hasPhoto: true` below.
    // --- Profile Photo ---
   profileImage: {
    hasPhoto: true,
    photoPath: "/images/IMG_6208.JPG",
    alt: "Portrait of Guru Sajjan",
  },
  // --- About Copy (editable paragraphs) ---
  about: {
    headline:
      "Designing clean interfaces and dependable web software from first principles.",
    paragraphs: [
      "I am Guru Sajjan, a Computer Science Engineering student at Basaveshwar Engineering College (expected graduation 2028) with a strong focus on web development, UI/UX design, and practical software engineering.",
      "I enjoy working across both the frontend and backend—turning ideas into responsive, accessible websites and web applications using modern tools like Next.js, React, Django, Node.js, and relational or NoSQL databases.",
      "Alongside college, I actively learn through personal, academic, hackathon, and team projects, technical workshops, and leadership/volunteering experiences. I am currently open to freelance clients, internships, remote opportunities, and long-term placements as I work toward eventually building my own startup.",
    ],
    highlights: [
      {
        label: "Focus Areas",
        value: "Frontend, Backend & UI/UX",
      },
      {
        label: "Education",
        value: "B.E. CSE · Class of 2028",
      },
      {
        label: "Schedule",
        value: "Part-time alongside college",
      },
      {
        label: "Long-Term Goal",
        value: "Building my own startup",
      },
    ],
  },

  // --- Contact & Social Links ---
  // Leave a URL empty ("") to show a clean placeholder state instead of a broken link.
  contact: {
    email: "workwithgurusajjan@gmail.com",
    instagramHandle: "gururaj__sajjan_30",
    instagramUrl: "https://www.instagram.com/gururaj__sajjan_30/",
    // Add your GitHub username (e.g., "gurusajjan") when ready.
    // This also automatically enables the live GitHub Activity widget!
    githubUsername: "",
    githubUrl: "", // Example: "https://github.com/your-username"
    linkedinUrl: "", // Example: "https://www.linkedin.com/in/your-profile"
  },

  // --- WhatsApp Configuration (Safe by Default) ---
  // IMPORTANT: Do NOT set `enabled: true` until you want your business/WhatsApp
  // number visible. Format `phoneE164` with country code and no `+` or spaces,
  // e.g. "9198XXXXXXXX".
  whatsapp: {
    enabled: false,
    phoneE164: "",
    defaultMessage:
      "Hi Guru, I visited gurusajjan.in and would like to discuss a web project or opportunity.",
  },

  // --- Resume Configuration ---
  // To add your resume:
  // 1. Save your PDF as `public/resume/guru-sajjan-resume.pdf`
  // 2. Set `isUploaded: true` below.
  resume: {
    isUploaded: false,
    filePath: "/resume/guru-sajjan-resume.pdf",
    fileName: "Guru-Sajjan-Resume.pdf",
    lastUpdatedLabel: "Placeholder · Add your PDF to enable direct download",
  },

  // --- Theme & Interactive Features ---
  theme: {
    // Options: "system" | "dark" | "light"
    defaultMode: "dark",
  },
  features: {
    // Subtle 3D interactive wireframe in the Hero section (desktop with WebGL + motion allowed)
    hero3D: true,
    // Custom subtle magnetic ring cursor on desktop pointers only (automatically off on touch)
    customCursor: true,
    // Optional AI Portfolio Assistant (remains disabled/offline unless GEMINI_API_KEY is set on the server)
    aiAssistant: {
      enabled: true,
      assistantName: "Ask Guru's Portfolio",
      welcomeMessage:
        "Hi! Once configured with a server-side API key, I can answer questions about Guru's skills, services, and education.",
    },
  },
};
