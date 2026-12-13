import type { MetadataRoute } from "next";
import { locales } from "@/shared/config/i18n/locales-config";
import { siteUrl } from "@/shared/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: locales.flatMap((locale) => [`/${locale}/settings`, `/${locale}/statistics`]),
    },
    sitemap: new URL("/sitemap.xml", siteUrl()).href,
    host: siteUrl().origin,
  };
}
