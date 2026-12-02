import type { APIRoute } from 'astro';

// Se genera a partir de `site` (astro.config.mjs) para que el enlace al
// sitemap cambie solo cuando se confirme el dominio definitivo.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL('/sitemap.xml', site).href;

  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
