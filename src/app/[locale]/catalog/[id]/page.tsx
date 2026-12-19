import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { MovieDetails } from "@/widgets";
import { MoviePageClient } from "./MoviePageClient";
import { MediaType } from "@/shared/stores/movie-catalog";
import { movieQueryOptions, type MediaDetails } from "@/shared/hooks/useMedia";
import { QueryClient } from "@tanstack/react-query";
import { languageAlternates, openGraphLocale, pageMetadata, SITE_NAME } from "@/shared/config/seo";

interface Params {
  locale: string;
  id: string;
}

interface SearchParams {
  mediaType: MediaType;
}

interface Props {
  params: Promise<Params>;
  searchParams: Promise<SearchParams>;
}

function resolveMediaType(value: string | undefined): "movie" | "tv" {
  return value === "tv" ? "tv" : "movie";
}

function mediaTitle(movie: MediaDetails) {
  return movie.mediaType === "tv" ? movie.name : movie.title;
}

function mediaDescription(movie: MediaDetails, title: string) {
  const raw = movie.overview?.trim() || movie.tagline?.trim() || title;
  if (raw.length <= 180) return raw;

  const cut = raw.slice(0, 177);
  const space = cut.lastIndexOf(" ");
  return `${(space > 100 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { id, locale } = await params;
  const mediaType = resolveMediaType((await searchParams).mediaType);
  const path = `/catalog/${id}?mediaType=${mediaType}`;

  try {
    const movie = await new QueryClient().fetchQuery(
      movieQueryOptions(Number(id), mediaType, locale),
    );

    if (!movie) return pageMetadata(locale, "catalog", "/catalog");

    const title = mediaTitle(movie);
    const description = mediaDescription(movie, title);
    const image = movie.backdropUrl || movie.posterUrl;

    return {
      title,
      description,
      alternates: {
        canonical: `/${locale}${path}`,
        languages: languageAlternates(path),
      },
      openGraph: {
        title,
        description,
        url: `/${locale}${path}`,
        siteName: SITE_NAME,
        type: movie.mediaType === "tv" ? "video.tv_show" : "video.movie",
        images: image ? [{ url: image, alt: title }] : undefined,
        ...openGraphLocale(locale),
      },
      twitter: {
        card: image ? "summary_large_image" : "summary",
        title,
        description,
        images: image ? [image] : undefined,
      },
    };
  } catch {
    return pageMetadata(locale, "catalog", "/catalog");
  }
}

export default async function MoviePage({ params, searchParams }: Props) {
  const { id, locale } = await params;

  const mediaType = resolveMediaType((await searchParams).mediaType);
  const mediaId = Number(id);

  if (!Number.isInteger(mediaId) || mediaId <= 0) notFound();

  const queryClient = new QueryClient();

  let movie: MediaDetails | undefined;

  try {
    movie = await queryClient.fetchQuery(movieQueryOptions(mediaId, mediaType, locale));
  } catch {
    notFound();
  }

  if (!movie) notFound();

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <MoviePageClient movie={movie} />
        <MovieDetails movie={movie} />
      </main>
    </MotionConfig>
  );
}
