"use client";

import { useTranslations } from "next-intl";
import { ImdbIcon, TmdbIcon } from "@/shared/icons";
import { ratingColor } from "@/shared/lib";
import { cn } from "@/shared/lib/utils";

interface Props {
  ratingImdb?: number | null;
  voteAverage: number;
}

export const Rating = ({ ratingImdb, voteAverage }: Props) => {
  const t = useTranslations("movie.card");

  const imdbRating = ratingImdb != null && ratingImdb > 0 ? ratingImdb : null;
  const hasTmdb = voteAverage > 0;

  return (
    <div className="absolute top-2.5 right-2.5 left-14 z-20 flex flex-wrap justify-end gap-1.5">
      {imdbRating != null && (
        <div
          className="flex h-6 items-center gap-1 rounded-md bg-black/75 pr-1.5 shadow-md"
          title={t("imdb")}
        >
          <span className="inline-flex h-6 items-center overflow-hidden rounded-l-md bg-[#F5C518] px-0.5">
            <ImdbIcon className="h-9 w-9 shrink-0 text-black stroke-none" />
          </span>

          <span
            className={cn("text-xs font-bold tabular-nums leading-none", ratingColor(imdbRating))}
          >
            {imdbRating.toFixed(1)}
          </span>
        </div>
      )}

      {hasTmdb && (
        <div
          className="flex h-6 items-center gap-1 rounded-md bg-black/75 pr-1.5 shadow-md"
          title={t("tmdb")}
        >
          <span className="inline-flex h-6 items-center rounded-l-md bg-[#0d253f] px-1">
            <TmdbIcon className="h-2.5 w-auto" />
          </span>

          <span
            className={cn("text-xs font-bold tabular-nums leading-none", ratingColor(voteAverage))}
          >
            {voteAverage.toFixed(1)}
          </span>
        </div>
      )}
    </div>
  );
};
