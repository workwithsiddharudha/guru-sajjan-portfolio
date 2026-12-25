# GURU SAJJAN. — Personal Portfolio (`gurusajjan.in`)

A clean, Apple-inspired personal portfolio built with **Next.js (App Router)**, **React**, **Tailwind CSS**, **Framer Motion**, and selective **Three.js** 3D visuals.

## Quick Start

1. Install **Node.js (LTS)** from <https://nodejs.org>.
2. Open this folder in VS Code and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open <http://localhost:3000> in your browser.

## Where to Edit Content (Beginner-Friendly)

You do **not** need to modify React components to update your details:

- `src/config/site.js` — Name, bio, education, email, Instagram, GitHub/LinkedIn URLs, profile photo, resume PDF toggle, WhatsApp toggle, and theme defaults.
- `src/config/sections.js` — Show, hide, or reorder sections on the homepage.
- `src/data/skills.js` — Add, edit, or remove skills and categories.
- `src/data/projects.js` — Replace sample entries with real projects and set `isPlaceholder: false`. The Projects section stays hidden until then.
- `src/data/services.js` — Edit freelance service descriptions and deliverables.
- `src/data/experience.js` — Update education, hackathons, workshops, leadership, and certifications.
- `src/data/testimonials.js` — Stays hidden while empty (`[]`). Add genuine testimonials when ready.

The Resume section stays hidden until `resume.isUploaded` is `true`. The AI assistant is off until `features.aiAssistant.enabled` is `true`.

## Optional Server Integrations (`.env.local`)

Copy `.env.example` to `.env.local` only if you want to enable:
- **Direct Form Email Forwarding** (`WEB3FORMS_ACCESS_KEY` or `FORMSPREE_ENDPOINT`)
- **AI Portfolio Assistant** (`GEMINI_API_KEY`)

Never commit `.env.local` to GitHub, and never prefix secret keys with `NEXT_PUBLIC_`.
