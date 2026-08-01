/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: true,
  },
  images: {
    domains: ["res.cloudinary.com", "images.unsplash.com", "i.ytimg.com"],
  },
}

module.exports = nextConfig
