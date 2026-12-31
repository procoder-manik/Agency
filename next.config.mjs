import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const https = Boolean(process.env.VERCEL || process.env.FORCE_HTTPS);
const CSP = "frame-ancestors 'self'; base-uri 'self'; form-action 'self' https://*.sslcommerz.com https://*.paypal.com; object-src 'none'" + (https ? '; upgrade-insecure-requests' : '');
const PITCH_SANDBOX = 'sandbox allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-modals allow-downloads allow-presentation allow-top-navigation-by-user-activation';
const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  // Always https. Behind a host that handles https itself (no FORCE_HTTPS) subdomains are left out.
  { key: 'Strict-Transport-Security', value: https ? 'max-age=63072000; includeSubDomains; preload' : 'max-age=31536000' },
];

// `npm run package:hosting` sets NEXT_OUTPUT=standalone: a self-contained server for normal Node.js hosting. Vercel is unchanged.
const standalone = process.env.NEXT_OUTPUT === 'standalone';
/* Addresses of the earlier version of this site, so links and search results keep working. */
const MOVED = { '/work': '/portfolio', '/work/:slug': '/portfolio/:slug', '/resume': '/about', '/privacy': '/privacy-policy', '/terms': '/terms-and-conditions', '/areas-we-serve': '/service-areas', '/services/care-plan': '/services/website-care',
  '/local-seo': '/services/local-seo', '/technical-seo': '/services/technical-seo', '/google-ads-management': '/services/google-ads', '/ai-chatbot-development': '/services/ai-chatbot' };

const nextConfig = {
  ...(standalone ? { output: 'standalone', outputFileTracingRoot: dirname(fileURLToPath(import.meta.url)) } : {}),
  reactStrictMode: true,
  // LOW_MEMORY=1: one build worker, for small computers.
  ...(process.env.LOW_MEMORY ? { experimental: { cpus: 1, workerThreads: false, webpackMemoryOptimizations: true } } : {}),
  poweredByHeader: false,
  // Title and description always stand in the head, for every visitor and robot, also on pages made per request (/contact).
  htmlLimitedBots: /.*/,
  // A new value on every build, so cached content never outlives a deploy.
  env: { CONTENT_BUILD_ID: String(Date.now()) },
  compress: true,
  serverExternalPackages: ['mongoose', 'bcryptjs', 'nodemailer'],
  // No next/image is used (plain <img>), so the image optimizer is switched off entirely.
  images: { unoptimized: true },
  // Common addresses for the Help center.
  async redirects() {
    return ['/support', '/help-center', '/helpcenter', '/knowledge-base'].map((source) => ({ source, destination: '/help', permanent: true }))
      .concat(Object.entries(MOVED).map(([source, destination]) => ({ source, destination, permanent: true })));
  },
  // A client screenshot missing on this server (see scripts/get-shots.mjs) comes from the copy on Vercel. Local files win.
  async rewrites() {
    return process.env.VERCEL ? [] : { beforeFiles: [], afterFiles: [], fallback: [{ source: '/work-shots/:file', destination: 'https://agency-pink-nine.vercel.app/work-shots/:file' }] };
  },
  async headers() {
    return [
      { source: '/:path*', headers: security },
      // Page security policy: the home page and every address with two or more parts. One-part addresses get it from middleware.js.
      { source: '/', headers: [{ key: 'Content-Security-Policy', value: CSP }] },
      { source: '/:a/:rest+', headers: [{ key: 'Content-Security-Policy', value: CSP }] },
      // A pitch website opened by its internal address is always sandboxed too.
      { source: '/api/pitch-sites/page/:slug', headers: [{ key: 'Content-Security-Policy', value: `${CSP}; ${PITCH_SANDBOX}` }] },
      { source: '/seed/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/account/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'private, no-store' }] },
      { source: '/account', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'private, no-store' }] },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store' }] },
    ];
  },
};
export default nextConfig;
