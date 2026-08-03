import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Enable static exports for SSG
  output: 'export',

  // Configure images for static export
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },

  // Trailing slashes for static hosting compatibility
  trailingSlash: true,
}

export default nextConfig
