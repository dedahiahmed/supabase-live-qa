import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // The talk slides are copied to public/slides at build time (see "prebuild").
  async redirects() {
    return [{ source: "/slides", destination: "/slides/index.html", permanent: false }];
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
