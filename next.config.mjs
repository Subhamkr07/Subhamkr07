/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "graph.org",
      },
      {
        protocol: "https",
        hostname: "pub-56a2cda7ff664ad9a7cbceeaf04a9b33.r2.dev",
      },
      {
        protocol: "https",
        hostname: "song.shubhamkr.site",
      },
    ],
  },
};

export default nextConfig;
