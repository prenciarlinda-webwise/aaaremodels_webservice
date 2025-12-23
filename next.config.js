/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // For Hostinger VPS with Node.js - keep this commented
  // Uncomment only if you need static export (API routes won't work)
  // output: 'export',
}

module.exports = nextConfig
