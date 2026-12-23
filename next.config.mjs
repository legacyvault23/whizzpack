/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Frame-Options',             value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options',      value: 'nosniff' },
  { key: 'Referrer-Policy',             value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy',          value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security',   value: 'max-age=31536000; includeSubDomains' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https://images.unsplash.com https://images.pexels.com https://pngimg.com https://www.google-analytics.com https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://www.google.co.in https://googleads.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com",
      "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://region1.google-analytics.com https://www.googleadservices.com https://www.google.com https://www.google.co.in https://googleads.g.doubleclick.net https://ad.doubleclick.net https://stats.g.doubleclick.net https://pagead2.googlesyndication.com",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join('; '),
  },
];

const nextConfig = {
  trailingSlash: false,
  images: { unoptimized: true },
  async headers() {
    return [
      { source: '/(.*)', headers: securityHeaders },
      {
        source: '/(|corrugated-boxes|cotton-seed-bags|cotton-tote-bags|cotton-dust-bags|cotton-bags-europe|packaging-australia|pizza-boxes|privacy-policy)',
        headers: [{ key: 'Cache-Control', value: 's-maxage=86400, stale-while-revalidate=604800' }],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/portal', destination: '/portal/dashboard', permanent: false },
      { source: '/blog', destination: '/blogs', permanent: true },
      { source: '/blog/:slug*', destination: '/blogs/:slug*', permanent: true },
      // Merged duplicate blog posts (2026-12-22)
      { source: '/blogs/cotton-seed-bags-sourcing-guide-usa-uk', destination: '/blogs/sourcing-cotton-seed-bags-from-india', permanent: true },
      { source: '/blogs/cotton-seed-bags-wholesale-supplier-india', destination: '/blogs/sourcing-cotton-seed-bags-from-india', permanent: true },
      { source: '/blogs/cotton-seed-bags-uk-buyers-guide', destination: '/blogs/importing-cotton-bags-seeds-uk-customs', permanent: true },
      { source: '/blogs/custom-printed-cotton-seed-bags-moq', destination: '/blogs/custom-printed-cotton-seed-bags-retail-brands', permanent: true },
      { source: '/blogs/cotton-bags-seeds-germination-breathability-guide', destination: '/blogs/cotton-bags-vs-plastic-bags-seed-storage', permanent: true },
      { source: '/blogs/oeko-tex-cotton-seed-bags-india', destination: '/blogs/gots-vs-oeko-tex-cotton-bags-seeds', permanent: true },
      { source: '/blogs/why-import-packaging-from-india', destination: '/blogs/packaging-supplier-india-moq-lead-times', permanent: true },
      { source: '/blogs/custom-printed-boxes-with-logo-buyers-guide', destination: '/blogs/custom-printed-corrugated-boxes-ecommerce-guide', permanent: true },
      { source: '/blogs/cardboard-shipping-boxes-bulk-guide', destination: '/blogs/bulk-corrugated-boxes-usa-supplier-india', permanent: true },
      { source: '/blogs/how-to-import-corrugated-boxes-from-india', destination: '/blogs/importing-corrugated-boxes-from-india-to-usa', permanent: true },
      { source: '/blogs/corrugated-boxes-uk-import-guide', destination: '/blogs/corrugated-boxes-india-for-uk-businesses', permanent: true },
      { source: '/blogs/double-wall-corrugated-boxes-india-supplier', destination: '/blogs/heavy-duty-corrugated-boxes-export-shipping', permanent: true },
      // Redirect WordPress-style search URLs (e.g. from Google Ads ValueTrack templates)
      {
        source: '/',
        has: [{ type: 'query', key: 's' }],
        destination: '/',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: '/', destination: '/index.html' },
      { source: '/corrugated-boxes', destination: '/corrugated-boxes.html' },
      { source: '/cotton-seed-bags', destination: '/cotton-seed-bags.html' },
      { source: '/cotton-tote-bags', destination: '/cotton-tote-bags.html' },
      { source: '/cotton-dust-bags', destination: '/cotton-dust-bags.html' },
      { source: '/cotton-bags-europe', destination: '/cotton-bags-europe.html' },
      { source: '/packaging-australia', destination: '/packaging-australia.html' },
      { source: '/pizza-boxes', destination: '/pizza-boxes.html' },
      { source: '/privacy-policy', destination: '/privacy-policy.html' },
      { source: '/thank-you', destination: '/thank-you.html' },
    ];
  },
};
export default nextConfig;