import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old addresses from earlier versions point to their new homes.
  async redirects() {
    return [
      { source: "/kholofelo", destination: "/", permanent: true },
      { source: "/kholofelo/how-it-works", destination: "/how-it-works", permanent: true },
      { source: "/kholofelo/find-a-trial", destination: "/find-a-trial", permanent: true },
      { source: "/kholofelo/contact", destination: "/contact", permanent: true },
      { source: "/advertise", destination: "/news/advertise", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
