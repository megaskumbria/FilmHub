"use client";

import { useTranslations } from "next-intl";
import { PosterPreviewActions, PosterUpload, useRandomPosterStore } from "@/features";
import { DotGrid } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { useRandomPosterAction } from "@/shared/hooks";
import { useMovieCardLayout } from "@/shared/stores/movie-card-layout";
import { ZONES } from "../model/zones";

interface Props {
  className?: string;
  showTitle?: boolean;
  isModal?: boolean;
}

export const CardPreview = ({ className, showTitle = true, isModal = false }: Props) => {
  const t = useTranslations("settings.card");
  const layout = useMovieCardLayout((state) => state.layout);
  const { mediaPreviewInfo, resetPosterPreview } = useRandomPosterStore();
  const { isPending, handleGetRandomPoster } = useRandomPosterAction();

  return (
    <section
      className={cn(
        "relative isolate flex min-h-0 flex-col items-center gap-6 overflow-x-hidden overflow-y-auto bg-obsidian px-5 py-6 drawer-scroll",
        isModal && "h-full",
        className,
      )}
    >
      <DotGrid />

      <div className="pointer-events-none absolute top-1/3 left-1/2 -z-1 size-72 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

      {showTitle && (
        <p className="relative text-[11px] font-semibold tracking-[0.2em] text-zinc-muted uppercase">
          {t("preview")}
        </p>
      )}

      <div className="relative w-full max-w-64 sm:max-w-72">
        <PosterUpload flagPreview={true} media={mediaPreviewInfo} />
      </div>

      <ul className="relative flex flex-wrap items-center justify-center gap-1.5">
        {ZONES.map(({ key, dotClass }) => {
          const count = layout[key].length;

          return (
            <li
              key={key}
              className={cn(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors",
                count > 0 ?
                  "border-white/10 bg-white/4 text-foreground/85"
                : "border-white/5 text-zinc-muted/60",
              )}
            >
              <span
                className={cn("size-1.5 rounded-full", dotClass, count === 0 && "opacity-40")}
              />
              {t(key)}
              <span className="tabular-nums text-zinc-muted">{count}</span>
            </li>
          );
        })}
      </ul>

      <div className="relative mt-auto flex items-center gap-2">
        <PosterPreviewActions
          onResetPreview={resetPosterPreview}
          onGetRandomPoster={handleGetRandomPoster}
          isLoading={isPending}
        />
      </div>
    </section>
  );
};
