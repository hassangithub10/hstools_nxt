import { NextResponse } from "next/server";
import { activePhase1Tools } from "@/lib/db/seed-data";
import { activeBlogPosts } from "@/lib/db/blog-data";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hstools.com";

  // Static pages
  const staticPages = [
    "",
    "/tools",
    "/blog",
    "/privacy",
    "/terms",
    "/disclaimer",
    "/dmca",
    "/accessibility",
    "/contact",
  ];

  // Category pages
  const categories = [
    "/category/image-tools",
    "/category/pdf-tools",
    "/category/converters",
    "/category/document-tools",
    "/category/calculators",
    "/category/developer-text-tools",
  ];

  // Live Tools
  const toolPages = activePhase1Tools.map((t) => `/tool/${t.slug}`);

  // Live Blog Articles
  const blogPages = activeBlogPosts.map((b) => `/blog/${b.slug}`);

  const allUrls = [...staticPages, ...categories, ...toolPages, ...blogPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allUrls
    .map(
      (path) => `
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${path === "" ? "1.0" : path.startsWith("/tool") ? "0.9" : "0.7"}</priority>
  </url>`
    )
    .join("")}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=43200",
    },
  });
}
