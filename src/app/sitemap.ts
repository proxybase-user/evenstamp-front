import type { MetadataRoute } from 'next';
import { getBaseUrl } from '@/lib/seo-schemas';
import { PAGE_LAST_MODIFIED } from '@/lib/seo-dates';

type SitemapEntry = {
  path: string;
  changeFrequency: 'weekly' | 'monthly';
  priority: number;
};

const PAGES: SitemapEntry[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/pricing', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/device-fingerprinting', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/device-identity', changeFrequency: 'monthly', priority: 0.9 },
  {
    path: '/ecommerce-fraud-detection',
    changeFrequency: 'monthly',
    priority: 0.9,
  },
  { path: '/free-trial-abuse', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/promo-abuse', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/return-fraud', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/first-party-fraud', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/multi-accounting', changeFrequency: 'weekly', priority: 0.9 },
  {
    path: '/alternatives/fingerprintjs',
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  { path: '/bot-detection', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/canvas-fingerprinting', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/tls-fingerprinting', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/ai-agent-detection', changeFrequency: 'weekly', priority: 0.8 },
  {
    path: '/ai-agent-detection/meta-muse',
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  {
    path: '/ai-agent-detection/grok-bot',
    changeFrequency: 'weekly',
    priority: 0.7,
  },
  { path: '/privacy', changeFrequency: 'monthly', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const fallback = new Date();

  return PAGES.map((page) => {
    const lastModified = PAGE_LAST_MODIFIED[page.path];
    return {
      url: page.path === '/' ? baseUrl : `${baseUrl}${page.path}`,
      lastModified: lastModified ? new Date(lastModified) : fallback,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    };
  });
}
