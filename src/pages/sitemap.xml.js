import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const posts = await getCollection('writing', ({ data }) => !data.draft);

  const staticPages = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/contact', priority: '0.6', changefreq: 'yearly' },
    { path: '/writing', priority: '0.9', changefreq: 'weekly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
    { path: '/disclaimer', priority: '0.3', changefreq: 'yearly' }
  ];

  const staticUrls = staticPages.map((p) => ({
    loc: new URL(p.path, site).toString(),
    changefreq: p.changefreq,
    priority: p.priority,
    lastmod: null
  }));

  const postUrls = posts.map((post) => ({
    loc: new URL(`/writing/${post.slug}`, site).toString(),
    lastmod: (post.data.updatedDate ?? post.data.pubDate)
      .toISOString()
      .split('T')[0],
    changefreq: 'monthly',
    priority: '0.7'
  }));

  const allUrls = [...staticUrls, ...postUrls];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
${u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : ''}    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}