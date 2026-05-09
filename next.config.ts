import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack ke saath next-pwa compatible nahi — webpack use karo
  turbopack: {},
};

// PWA sirf production mein enable karo
if (process.env.NODE_ENV === "production") {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const withPWA = require("next-pwa")({
    dest: "public",
    register: true,
    skipWaiting: true,
    runtimeCaching: [
      {
        urlPattern: /^https:\/\/server\.arcgisonline\.com\/ArcGIS\/rest\/services\/World_Imagery\/MapServer\/tile\/.*/,
        handler: "CacheFirst",
        options: {
          cacheName: "uaf-map-tiles",
          expiration: {
            maxEntries: 1000,
            maxAgeSeconds: 60 * 60 * 24 * 30,
          },
          cacheableResponse: { statuses: [0, 200] },
        },
      },
      {
        urlPattern: /^\/_next\/.*/,
        handler: "StaleWhileRevalidate",
        options: { cacheName: "nextjs-static" },
      },
    ],
  });
  module.exports = withPWA(nextConfig);
} else {
  module.exports = nextConfig;
}
