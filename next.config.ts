import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // WebP only: AVIF is a little smaller but much slower to make on first view.
    formats: ["image/webp"],
    qualities: [72, 80],
  },
  experimental: {
    // English and Arabic have separate root layouts, so the 404 page stands alone.
    globalNotFound: true,
  },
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
