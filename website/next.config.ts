import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Blog cover URLs are entered in the admin and facility photos live on Cloudflare R2,
    // so any HTTPS host is allowed.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
  // Old service pages from before the services were grouped into Soft FM and Hard FM.
  async redirects() {
    return [
      { source: "/services/fumigation", destination: "/services/soft-facility-management", permanent: true },
      { source: "/services/facility-management", destination: "/services", permanent: true },
      { source: "/services/asset-property-management", destination: "/services", permanent: true },
      { source: "/services/project-support-services", destination: "/services", permanent: true },
    ];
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
