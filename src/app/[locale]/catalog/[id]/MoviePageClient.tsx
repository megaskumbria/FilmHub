"use client";

import { useState, useMemo } from "react";
import { getMediaTitles } from "@/shared/lib";
import { MediaDetails } from "@/shared/hooks/useMedia";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { MovieInfoPanel, PosterCarousel } from "@/widgets";
import { Button } from "@/shared/ui";
import { IconEye, IconEyeOff } from "@tabler/icons-react";

interface Props {
  movie: MediaDetails;
}

export const MoviePageClient = ({ movie }: Props) => {
  const t = useTranslations("movie");

  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [isUiHidden, setIsUiHidden] = useState<boolean>(false);

  const frames = useMemo<string[]>(() => {
    const stills = movie.stillsReady ? movie.stills.filter(Boolean) : [];
    if (movie.backdropUrl) return [movie.backdropUrl, ...stills];
    return stills;
  }, [movie]);

  const { localized } = getMediaTitles(movie);

  const frame = frames[frameIndex] ?? frames[0] ?? null;
  const hasFrame = frame != null;
  const hasFilmStrip = frames.length > 1;
  const posterAtmosphere = !hasFrame ? movie.posterUrl : null;
  const hasStage = hasFrame || Boolean(posterAtmosphere);

  return (
    <section className="relative overflow-hidden max-sm:flex max-sm:flex-col sm:h-svh sm:min-h-160">
      <div
        className={cn(
          "absolute inset-0",
          hasStage ?
            "max-sm:relative max-sm:inset-auto max-sm:mt-16 max-sm:aspect-video max-sm:w-full max-sm:shrink-0"
          : "max-sm:hidden",
        )}
      >
        {frame ?
          <AnimatePresence mode="sync">
            <motion.div
              key={frame}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              <Image
                src={frame}
                alt={localized}
                fill
                sizes="100vw"
                className="object-contain object-top sm:object-cover sm:object-center"
                priority
              />
            </motion.div>
          </AnimatePresence>
        : posterAtmosphere ?
          <div aria-hidden className="absolute inset-0">
            <Image
              src={posterAtmosphere}
              alt=""
              fill
              sizes="100vw"
              className="scale-125 object-cover opacity-40 blur-3xl saturate-150"
              priority
            />
            <div className="absolute inset-0 bg-background/45" />
          </div>
        : <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-surface-elevated)_0%,var(--color-surface)_46%,var(--color-background)_78%)]"
          />
        }
      </div>

      {hasStage && (
        <motion.div
          aria-hidden
          animate={{ opacity: isUiHidden ? 0 : 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 hidden sm:block"
        >
          <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-t from-background/70 via-background/40 to-transparent" />
        </motion.div>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-24 bg-linear-to-t from-background to-transparent sm:block" />

      <div
        className={cn(
          "relative grid grid-cols-[minmax(0,1fr)] gap-8 px-6 pb-4 sm:pb-10 max-sm:h-auto max-sm:pt-4 sm:h-full sm:grid-rows-[minmax(0,1fr)_auto] sm:pt-24 lg:grid-rows-1 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14 lg:px-14 lg:pb-14",
          hasFilmStrip && "lg:grid-cols-[minmax(0,1fr)_11rem]",
          !hasFrame && "lg:grid-cols-1",
          !hasStage && "max-sm:mt-16",
        )}
      >
        <div className={cn("flex min-w-0 flex-col justify-end", isUiHidden && "max-sm:hidden")}>
          <MovieInfoPanel movie={movie} isUiHidden={isUiHidden} />
        </div>

        {hasFrame && (
          <aside className="flex min-h-0 flex-col justify-end gap-4 max-sm:justify-start">
            {hasFilmStrip && (
              <PosterCarousel
                frames={frames}
                activeIndex={frameIndex}
                onSelect={setFrameIndex}
                titleToDisplay={localized}
              />
            )}

            <Button
              variant="glass"
              size="sm"
              onClick={() => setIsUiHidden((hidden) => !hidden)}
              className="gap-2 self-end rounded-full px-3.5 font-manrope text-xs font-semibold text-white/80 hover:text-white max-sm:hidden lg:self-stretch"
            >
              {isUiHidden ?
                <IconEye className="size-4" />
              : <IconEyeOff className="size-4" />}
              <span>{isUiHidden ? t("showUi") : t("posterOnly")}</span>
            </Button>
          </aside>
        )}
      </div>
    </section>
  );
};
