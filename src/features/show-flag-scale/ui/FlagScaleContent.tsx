"use client";

import { IconChevronLeft } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { Button, Skeleton } from "@/shared/ui";
import { useGetFlagsScale } from "../lib/useGetFlagsScale";
import { ScaleRung } from "./ScaleRung";

const FALLBACK_COLOR = "var(--accent)";

interface Props {
  scaleId: string;
  scaleName: string;
  currentFlagId: string;
  onBack?: () => void;
}

export const FlagScaleContent = ({ scaleId, scaleName, currentFlagId, onBack }: Props) => {
  const t = useTranslations("flags");
  const { data: scale } = useGetFlagsScale(scaleId);

  if (!scale && !onBack) return null;

  const total = scale?.length ?? 0;
  const currentIndex = scale?.findIndex(({ id }) => id === currentFlagId) ?? -1;
  const currentColor = scale?.[currentIndex]?.color ?? FALLBACK_COLOR;

  return (
    <article
      className="flex flex-col gap-3 p-4"
      style={{
        backgroundImage: `radial-gradient(120% 90% at 100% 0%, color-mix(in srgb, ${currentColor} 18%, transparent), transparent 65%)`,
      }}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-1">
          {onBack && (
            <Button
              type="button"
              onClick={onBack}
              className="-ml-1 shrink-0 text-zinc-muted hover:text-foreground hover:bg-surface rounded-xl transition-all"
            >
              <IconChevronLeft />
            </Button>
          )}

          <h4 className="min-w-0 font-unbounded text-base leading-tight font-semibold text-foreground">
            {scaleName}
          </h4>
        </div>

        {currentIndex >= 0 && (
          <p className="flex items-baseline font-unbounded leading-none tabular-nums">
            <span className="sr-only">{t("level", { current: currentIndex + 1, total })}</span>

            <span aria-hidden className="text-2xl font-bold" style={{ color: currentColor }}>
              {currentIndex + 1}
            </span>

            <span aria-hidden className="text-sm text-zinc-muted">
              /{total}
            </span>
          </p>
        )}
      </header>

      <div className="flex flex-col gap-1">
        {scale ?
          <ol className="flex flex-col-reverse">
            {scale.map((flag, index) => (
              <ScaleRung
                key={flag.id}
                flag={flag}
                index={index}
                currentIndex={currentIndex}
                lowerColor={scale[index - 1]?.color}
                upperColor={scale[index + 1]?.color}
              />
            ))}
          </ol>
        : <div className="flex flex-col gap-2 py-1">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-7 w-full bg-white/8" />
            ))}
          </div>
        }
      </div>
    </article>
  );
};
