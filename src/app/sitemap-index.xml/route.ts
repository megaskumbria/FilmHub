import { generateSitemaps } from "../sitemap";
import { siteUrl } from "@/shared/config/seo";

export const revalidate = 3600;

export async function GET() {
  const origin = siteUrl().origin;
  const sitemaps = await generateSitemaps();
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemaps.map(({ id }) => `  <sitemap><loc>${origin}/sitemap/${id}.xml</loc></sitemap>`),
    "</sitemapindex>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}
