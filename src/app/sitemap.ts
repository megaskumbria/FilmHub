import type { MetadataRoute } from "next";
import { locales } from "@/shared/config/i18n/locales-config";
import { languageAlternates, siteUrl } from "@/shared/config/seo";

const PATHS = ["", "/catalog", "/about", "/creation-flag"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl().origin;

  return locales.flatMap((locale) =>
    PATHS.map((path) => {
      const languages = languageAlternates(path);

      return {
        url: `${origin}/${locale}${path}`,
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languages).map(([code, href]) => [code, `${origin}${href}`]),
          ),
        },
      };
    }),
  );
}
