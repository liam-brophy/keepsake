/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        // Sanity CDN
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  // Required to embed Sanity Studio in the app
  experimental: {
    taint: true,
  },
}

module.exports = nextConfig
