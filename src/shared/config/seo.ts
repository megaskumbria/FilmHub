import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { locales, type Locale } from "./i18n/locales-config";

export const SITE_NAME = "FilmHub";

const OPEN_GRAPH_LOCALE: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
};

const noIndexRobots: Metadata["robots"] = {
  index: false,
  follow: false,
};

export function siteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return new URL(configured);

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }

  if (process.env.VERCEL_URL) return new URL(`https://${process.env.VERCEL_URL}`);

  return new URL("http://localhost:5175");
}

function withPath(path: string) {
  if (!path) return "";
  return path.startsWith("/") ? path : `/${path}`;
}

export function languageAlternates(path = ""): Record<string, string> {
  const suffix = withPath(path);

  return {
    ...Object.fromEntries(locales.map((code) => [code, `/${code}${suffix}`])),
    "x-default": `/en${suffix}`,
  };
}

export function openGraphLocale(locale: string) {
  return {
    locale: OPEN_GRAPH_LOCALE[locale as Locale] ?? "en_US",
    alternateLocale: locales
      .filter((code) => code !== locale)
      .map((code) => OPEN_GRAPH_LOCALE[code]),
  };
}

export async function pageMetadata(locale: string, key: string, path = ""): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "seo" });
  const title = t(`${key}.title`);
  const description = t(`${key}.description`);
  const suffix = withPath(path);

  return {
    title: suffix ? title : { absolute: `${title} — ${SITE_NAME}` },
    description,
    alternates: {
      canonical: `/${locale}${suffix}`,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${suffix}`,
      siteName: SITE_NAME,
      type: "website",
      ...openGraphLocale(locale),
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export function privateMetadata(locale: string, path: string): Metadata {
  const suffix = withPath(path);

  return {
    robots: noIndexRobots,
    alternates: {
      canonical: `/${locale}${suffix}`,
      languages: languageAlternates(path),
    },
    openGraph: {
      url: `/${locale}${suffix}`,
    },
  };
}
