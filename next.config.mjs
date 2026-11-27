/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable strict React checks during development to catch subtle bugs early.
  reactStrictMode: true,
  images: {
    // Allow local SVG/image placeholders without domain restrictions.
    unoptimized: false,
  },
};

export default nextConfig;
