import { VALID_PROFESSIONS } from "@/lib/professions"
import { CITIES } from "@/lib/cities"
import { BASE_URL, LAST_UPDATED } from "@/lib/constants"

interface RouteParams {
  params: Promise<{ slug: string }>
}

export async function GET(_request: Request, { params }: RouteParams) {
  const { slug: rawSlug } = await params
  const slug = rawSlug.replace(/\.xml$/, "")

  if (!VALID_PROFESSIONS.includes(slug)) {
    return new Response("Not found", { status: 404 })
  }

  const lastmod = LAST_UPDATED

  const professionPageUrl = `  <url>
    <loc>${BASE_URL}/${slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`

  const cityUrls = CITIES.map(
    (city) => `  <url>
    <loc>${BASE_URL}/${slug}/${city}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
  ).join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${professionPageUrl}
${cityUrls}
</urlset>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
