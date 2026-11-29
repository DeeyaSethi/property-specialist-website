import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The project-finance page was merged into /finance (builders section).
      { source: "/project-finance", destination: "/finance", permanent: true },
      // The investors page was merged into /buyers (now serves buyers and investors).
      { source: "/investors", destination: "/buyers", permanent: true },
    ];
  },
};

export default nextConfig;
