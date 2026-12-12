"use client";

import { useEffect, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { ChevronRight } from "lucide-react";
import { Button, InlineSvg } from "@/shared/ui";
import { loadFont } from "@/shared/lib";
import { cn } from "@/shared/lib/utils";
import { type FlagItem } from "@/shared/hooks";

interface Props {
  flag: FlagItem;
  total: number;
  onOpen: () => void;
  onPrefetch: () => void;
}

export const FlagOverflowRow = ({ flag, total, onOpen, onPrefetch }: Props) => {
  const t = useTranslations("flags");
  const level = flag.position + 1;
  const showLevel = total > 1;

  useEffect(() => {
    if (flag.fontFamily && flag.fontFamily !== "Manrope") {
      void loadFont(flag.fontFamily).catch(() => {});
    }
  }, [flag.fontFamily]);

  return (
    <Button
      type="button"
      variant="transparent"
      size="none"
      onClick={onOpen}
      onPointerEnter={onPrefetch}
      onFocus={onPrefetch}
      className="group/row h-auto w-full flex-col items-stretch gap-2 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[color-mix(in_srgb,var(--flag-color)_12%,transparent)] focus-visible:bg-[color-mix(in_srgb,var(--flag-color)_12%,transparent)] focus-visible:outline-none"
      style={{ "--flag-color": flag.color } as CSSProperties}
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[color-mix(in_srgb,var(--flag-color)_16%,transparent)]"
          style={{ color: flag.color }}
        >
          {flag.icon?.svgContent ?
            <InlineSvg svg={flag.icon.svgContent} className="size-3.5" />
          : <span aria-hidden className="size-1.5 rounded-full bg-current" />}
        </span>

        <span
          className="min-w-0 flex-1 truncate text-sm leading-5 font-semibold"
          style={{ color: flag.color, fontFamily: flag.fontFamily || "Manrope" }}
        >
          {flag.flagName}
        </span>

        {showLevel && (
          <span className="shrink-0 font-unbounded text-xs leading-none tabular-nums">
            <span className="sr-only">{t("level", { current: level, total })}</span>
            <span aria-hidden style={{ color: flag.color }}>
              {level}
            </span>
            <span aria-hidden className="text-zinc-muted/70">
              /{total}
            </span>
          </span>
        )}

        <ChevronRight className="-mr-1 size-3.5 shrink-0 text-zinc-muted/50 transition-[translate,color] duration-150 group-hover/row:translate-x-0.5 group-hover/row:text-foreground" />
      </span>

      {showLevel && (
        <span aria-hidden className="flex gap-0.5 pr-5 pl-8.5">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={cn(
                "h-1 flex-1 rounded-full",
                index < level ? "bg-(--flag-color)" : "bg-white/8",
              )}
              style={index < level ? { opacity: 0.45 + (0.55 * (index + 1)) / level } : undefined}
            />
          ))}
        </span>
      )}
    </Button>
  );
};
