// Per-page last-modified dates for sitemap.ts. Update a page's date when its
// content changes, so the sitemap does not claim every URL changed on every
// deploy. Keys are route paths without a trailing slash.
export const PAGE_LAST_MODIFIED: Record<string, string> = {
  '/': '2026-12-27',
  '/pricing': '2026-12-20',
  '/device-fingerprinting': '2026-12-20',
  '/device-identity': '2026-12-20',
  '/ecommerce-fraud-detection': '2026-12-27',
  '/free-trial-abuse': '2026-12-20',
  '/promo-abuse': '2026-12-20',
  '/return-fraud': '2026-12-27',
  '/first-party-fraud': '2026-12-27',
  '/multi-accounting': '2026-12-27',
  '/alternatives/fingerprintjs': '2026-12-20',
  '/bot-detection': '2026-12-27',
  '/canvas-fingerprinting': '2026-12-20',
  '/tls-fingerprinting': '2026-12-20',
  '/ai-agent-detection': '2026-11-15',
  '/ai-agent-detection/meta-muse': '2026-11-15',
  '/ai-agent-detection/grok-bot': '2026-11-15',
  '/privacy': '2026-11-07',
};
