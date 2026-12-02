// next.config.js
/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],

    formats: ["image/avif", "image/webp"],

    // 31 days
    minimumCacheTTL: 2678400,
  },

    async rewrites() {
    return [
      { source: "/uploads/:path*", destination: "/api/serve-upload/:path*" },
    ];
  },

    experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
    // Build fewer pages in parallel so we don't exceed the host's MySQL connection limit.
    cpus: 1,
    staticGenerationMaxConcurrency: 2,
    staticGenerationRetryCount: 3,
  },
};

module.exports = nextConfig;