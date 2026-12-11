/** @type {import('next').NextConfig} */
const nextConfig = {
  // No experimental appDir needed - App Router is stable
  images: {
    localPatterns: [
      {
        pathname: '/**',
      },
    ],
  },
  // Pages moved in the redesign. Old links (shared posts, outreach pages) keep working.
  async redirects() {
    return [
      { source: '/projects/jb-marks-govhub', destination: '/work/govhub', permanent: true },
      { source: '/projects/:slug', destination: '/work/:slug', permanent: true },
      { source: '/open-source', destination: '/about/open-source', permanent: true },
      { source: '/experience', destination: '/about/experience', permanent: true },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://us-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/array/:path*',
        destination: 'https://us-assets.i.posthog.com/array/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://us.i.posthog.com/:path*',
      },
    ]
  },
  skipTrailingSlashRedirect: true,
}

module.exports = nextConfig