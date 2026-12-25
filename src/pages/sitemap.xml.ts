import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog')).filter(p => p.data.published !== false);
  const baseUrl = 'https://rkmidigilabs.vercel.app';
  const currentDate = new Date().toISOString().split('T')[0];

  const staticPages = [
    '/',
    '/telemetry',
    '/products',
    '/products/teaching-whiteboard',
    '/products/risk-management-framework-tool',
    '/products/aigp-tool',
    '/products/soc-tool',
    '/products/rpa-grc-tool',
    '/grc-audit-report',
    '/threat-research',
    '/videos',
    '/training',
    '/training/cybersecurity-training',
    '/training/soc-training',
    '/training/servicenow-grc',
    '/training/rmf',
    '/training/aigp',
    '/training/cissp',
    '/training/cism',
    '/training/sap-pp-training',
    '/training/odoo-erp-training',
    '/courses',
    '/courses/cybersecurity-ethical-hacking-iso-27001-masterclass',
    '/courses/iso-42001-lead-implementer-masterclass',
    '/courses/eu-ai-act-technical-compliance-risk-assessment',
    '/courses/nist-ai-rmf-generative-ai-governance',
    '/courses/enterprise-soc-vapt-threat-hunting-flagship',
    '/courses/information-security-foundations-cyber-hygiene',
    '/specialised-training',
    '/corporate-training',
    '/case-studies',
    '/certifications',
    '/resources',
    '/company-profile',
    '/services',
    '/frameworks',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/blog',
  ];

  const postUrls = posts.map(p => `/blog/${p.slug}`);
  const allUrls = [...staticPages, ...postUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${allUrls.map(url => `  <url>
    <loc>${baseUrl}${url}</loc>
    <lastmod>${url.startsWith('/blog/') ? (posts.find(p => `/blog/${p.slug}` === url)?.data.date.toISOString().split('T')[0] || currentDate) : currentDate}</lastmod>
    <changefreq>${url === '/' || url.startsWith('/products') || url.startsWith('/grc-audit-report') || url.startsWith('/threat-research') || url.startsWith('/courses') ? 'daily' : 'weekly'}</changefreq>
    <priority>${url === '/' ? '1.0' : url.startsWith('/products') || url.startsWith('/grc-audit-report') || url.startsWith('/threat-research') || url.startsWith('/courses') || url.startsWith('/services') ? '0.95' : url.startsWith('/specialised') || url.startsWith('/corporate') || url.startsWith('/case-studies') || url.startsWith('/certifications') ? '0.9' : url.startsWith('/blog/') ? '0.85' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      'Cache-Control': 'public, max-age=3600'
    },
  });
}
