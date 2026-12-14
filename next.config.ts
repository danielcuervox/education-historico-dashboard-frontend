import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Sustituye el menú N de Next.js DevTools por el botón de navegación del dashboard.
  devIndicators: false,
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
