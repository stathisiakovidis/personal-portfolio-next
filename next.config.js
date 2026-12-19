/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  output: "export",
  distDir: "dist",
  images: {
    unoptimized: true,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },
  experimental: {
    optimizeCss: true,
  },
  poweredByHeader: false,
  // Hide the Next.js dev tools "N" button shown during `npm run dev`
  devIndicators: false,
  // Don't auto-generate AGENTS.md when `next dev` detects an AI coding agent
  agentRules: false,
};

module.exports = nextConfig;
