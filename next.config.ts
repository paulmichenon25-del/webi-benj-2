import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Pages replay autonomes (public/replay*.html) : /replay (soirée 1) et /replay/soiree-2.
  async rewrites() {
    return [
      { source: "/replay", destination: "/replay.html" },
      { source: "/replay/soiree-2", destination: "/replay-soiree-2.html" },
      { source: "/replay/portes-ouvertes", destination: "/replay-portes-ouvertes.html" },
    ];
  },
};

export default nextConfig;
