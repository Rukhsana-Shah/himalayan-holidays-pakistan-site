import { BASE_PATH } from '@/lib/basePath';
import { LEGACY_PAGES } from '@/lib/legacyPages';

// Writes a redirect page for each old static-site URL (e.g. /whyus.html → /why-us/),
// standing in for next.config redirects, which a static export can't use.
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LEGACY_PAGES).map(legacy => ({ legacy }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ legacy: string }> }) {
  const target = LEGACY_PAGES[(await params).legacy];
  const [path, hash] = target.split('#');
  const url = `${BASE_PATH}${path === '/' ? '/' : `${path}/`}${hash ? `#${hash}` : ''}`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>`
    + `<link rel="canonical" href="${url}"><meta name="robots" content="noindex">`
    + `<meta http-equiv="refresh" content="0; url=${url}"><script>location.replace(${JSON.stringify(url)})</script></head>`
    + `<body><p>This page has moved to <a href="${url}">${url}</a>.</p></body></html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
