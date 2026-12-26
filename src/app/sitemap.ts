import type { MetadataRoute } from "next";
import { locales } from "@/shared/config/i18n/locales-config";
import { languageAlternates, siteUrl } from "@/shared/config/seo";
import { API_URL } from "@/shared/api/config";
import { type MediaPage } from "@/shared/hooks/useMedia";
import { type CollectionsFeedData } from "@/shared/hooks/useCollectionsFeed";

const PATHS = ["", "/catalog", "/about", "/creation-flag"] as const;
const MOVIE_PAGES_PER_SITEMAP = 20;
const FETCH_CONCURRENCY = 8;
const REVALIDATE_SECONDS = 3600;
const FEED_PAGE_SIZE = 50;

export const revalidate = 3600;

const sitemapEntry = (origin: string, locale: string, path: string) => {
  const languages = languageAlternates(path);

  return {
    url: `${origin}/${locale}${path}`,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(languages).map(([code, href]) => [code, `${origin}${href}`]),
      ),
    },
  };
};

const localizedEntries = (origin: string, path: string) =>
  locales.map((locale) => sitemapEntry(origin, locale, path));

const getJson = async <T>(path: string): Promise<T | null> => {
  if (!API_URL) return null;

  try {
    const response = await fetch(`${API_URL}${path}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
};

const mapLimit = async <T, R>(
  items: T[],
  limit: number,
  mapper: (item: T) => Promise<R>,
): Promise<R[]> => {
  const results: R[] = [];

  for (let index = 0; index < items.length; index += limit) {
    const chunk = items.slice(index, index + limit);
    results.push(...(await Promise.all(chunk.map(mapper))));
  }

  return results;
};

const moviesPath = (page: number) =>
  `/movies?${new URLSearchParams({
    media_type: "all",
    page: String(page),
    query: "",
    with_genres: "",
    sort: "",
    year: "",
    country: "",
  })}`;

const feedPath = (page: number) =>
  `/collections-feed?${new URLSearchParams({
    genreId: "",
    sort: "",
    quantity: "",
    searchQuery: "",
    page: String(page),
    limit: String(FEED_PAGE_SIZE),
  })}`;

const loadPublicCollectionPaths = async (): Promise<string[]> => {
  const firstPage = await getJson<CollectionsFeedData>(feedPath(1));
  if (!firstPage) return [];

  const restPages = await mapLimit(
    Array.from({ length: Math.max(firstPage.totalPages - 1, 0) }, (_, index) => index + 2),
    FETCH_CONCURRENCY,
    (page) => getJson<CollectionsFeedData>(feedPath(page)),
  );

  const items = [firstPage, ...restPages].flatMap((page) => page?.items ?? []);
  const paths = new Set<string>();

  for (const item of items) {
    const userId = item.owner?.userId;
    if (!userId) continue;

    paths.add(`/collections/${userId}`);
    if (item.id) paths.add(`/collections/${userId}?collectionId=${item.id}`);
  }

  return [...paths];
};

const loadMoviePaths = async (sitemapId: number): Promise<string[]> => {
  const startPage = (sitemapId - 1) * MOVIE_PAGES_PER_SITEMAP + 1;
  const firstPage = await getJson<MediaPage>(moviesPath(startPage));
  if (!firstPage) return [];

  const endPage = Math.min(startPage + MOVIE_PAGES_PER_SITEMAP - 1, firstPage.totalPages);
  const restPages = await mapLimit(
    Array.from({ length: Math.max(endPage - startPage, 0) }, (_, index) => startPage + index + 1),
    FETCH_CONCURRENCY,
    (page) => getJson<MediaPage>(moviesPath(page)),
  );

  const paths = new Set<string>();

  for (const page of [firstPage, ...restPages]) {
    for (const item of page?.media ?? []) {
      if (item.mediaType !== "movie" && item.mediaType !== "tv") continue;
      paths.add(`/catalog/${item.id}?mediaType=${item.mediaType}`);
    }
  }

  return [...paths];
};

export async function generateSitemaps() {
  const firstPage = await getJson<MediaPage>(moviesPath(1));
  const movieSitemaps = Math.ceil((firstPage?.totalPages ?? 0) / MOVIE_PAGES_PER_SITEMAP);

  return Array.from({ length: movieSitemaps + 1 }, (_, id) => ({ id }));
}

export default async function sitemap(props: {
  id: Promise<string>;
}): Promise<MetadataRoute.Sitemap> {
  const origin = siteUrl().origin;
  const sitemapId = Number(await props.id);

  if (!Number.isInteger(sitemapId) || sitemapId <= 0) {
    const staticEntries = locales.flatMap((locale) =>
      PATHS.map((path) => sitemapEntry(origin, locale, path)),
    );
    const collectionPaths = await loadPublicCollectionPaths();

    return [...staticEntries, ...collectionPaths.flatMap((path) => localizedEntries(origin, path))];
  }

  const moviePaths = await loadMoviePaths(sitemapId);
  return moviePaths.flatMap((path) => localizedEntries(origin, path));
}
