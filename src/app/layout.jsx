import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: `${siteConfig.fullName} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.fullName}`,
  },
  description: `${siteConfig.tagline} Portfolio of ${siteConfig.fullName}, ${siteConfig.education.degree} student at ${siteConfig.education.institution}.`,
  keywords: [
    "Guru Sajjan",
    "gurusajjan.in",
    "Web Developer",
    "Freelance Web Developer",
    "Basaveshwar Engineering College",
    "Full-Stack Developer India",
    "Next.js Portfolio",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: `${siteConfig.fullName} — ${siteConfig.role}`,
    description: siteConfig.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName} — ${siteConfig.role}`,
    description: siteConfig.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.fullName,
  url: siteConfig.siteUrl,
  image: `${siteConfig.siteUrl}${siteConfig.profileImage.photoPath}`,
  jobTitle: siteConfig.role,
  email: `mailto:${siteConfig.contact.email}`,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: siteConfig.education.institution,
  },
  sameAs: [
    siteConfig.contact.instagramUrl,
    siteConfig.contact.githubUrl,
    siteConfig.contact.linkedinUrl,
  ].filter(Boolean),
};

// Runs before React hydration so there is zero flash of light/dark theme.
const themeInitScript = `
(function() {
  try {
    var key = 'guru-portfolio-theme';
    var saved = localStorage.getItem(key);
    var defaultMode = '${siteConfig.theme.defaultMode}';
    var resolved = saved || (defaultMode === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : defaultMode);
    if (resolved === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased selection:bg-accent/20">
        {/* Keyboard Accessibility: Skip directly to main content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-accent focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <MotionConfig reducedMotion="user">
          <ThemeProvider>
            <CustomCursor />
            <Navbar />
            <main id="main-content" className="min-h-screen">
              {children}
            </main>
            <Footer />
          </ThemeProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
