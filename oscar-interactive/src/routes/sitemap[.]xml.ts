import { createFileRoute } from "@tanstack/react-router";

// This is the canonical public domain. Do not derive sitemap URLs from the request host,
// because the legacy domain may still serve the app during the migration.
const SITE_ORIGIN = "https://interactiveeducation.org";

// Keep this list limited to public, indexable pages. Private tools and API routes stay excluded.
const PUBLIC_PAGES = ["/", "/about", "/exam-race", "/exam-simulator", "/bank-review"] as const;

function escapeXml(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = PUBLIC_PAGES.map((path) => `  <url><loc>${escapeXml(`${SITE_ORIGIN}${path}`)}</loc></url>`);
        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
          { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "no-store, max-age=0, must-revalidate" } },
        );
      },
    },
  },
});
