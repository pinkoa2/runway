// Prerendered to /sitemap.xml at build time. /qr is deliberately left out.
export const prerender = true;

const ORIGIN = 'https://tingcellostudio.org';
const PAGES = ['/', '/about', '/educator', '/contact'];

export function GET() {
	const urls = PAGES.map((p) => `\t<url><loc>${ORIGIN}${p}</loc></url>`).join('\n');
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
