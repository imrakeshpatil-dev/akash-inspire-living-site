/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      },
      {
        protocol: "https",
        hostname: "akashinspireliving.com"
      },
      {
        protocol: "https",
        hostname: "www.akashinspireliving.com"
      }
    ]
  }
};

export default nextConfig;
