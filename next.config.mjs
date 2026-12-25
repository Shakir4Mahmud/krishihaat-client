/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // route names written in the assignment
  async redirects() {
    return [
      { source: "/dashboard/operator/add-batch", destination: "/dashboard/operator/new-batch", permanent: false },
      { source: "/dashboard/operator/my-batches", destination: "/dashboard/operator/batches", permanent: false },
      { source: "/dashboard/operator/my-batches/:id", destination: "/dashboard/operator/batches/:id", permanent: false },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "http", hostname: "**" },
      { protocol: "https", hostname: "**" },
    ],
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