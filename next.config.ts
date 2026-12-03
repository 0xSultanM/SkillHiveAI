import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Round 1 submission: pure static frontend — no server, no API routes.
  // This makes it impossible for backend code to ship before Dec 11, 12:00 PM.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;