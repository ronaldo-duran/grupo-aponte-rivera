import type { APIRoute } from "astro";

// Sitemap escrito a mano: son pocas páginas y así no sumamos una dependencia.
// Al crear una página nueva, agrégala aquí.
const rutas = ["/", "/club/"];

export const GET: APIRoute = ({ site }) => {
  const urls = rutas
    .map((ruta) => `  <url><loc>${new URL(ruta, site).href}</loc></url>`)
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
