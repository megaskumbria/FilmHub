"use client";

import { useEffect, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { Button, InlineSvg } from "@/shared/ui";
import { loadFont } from "@/shared/lib";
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
      className="h-auto w-full justify-start gap-2.5 rounded-md px-2 py-2 text-left transition-colors hover:bg-[color-mix(in_srgb,var(--flag-color)_16%,transparent)] focus-visible:bg-[color-mix(in_srgb,var(--flag-color)_16%,transparent)] focus-visible:outline-none"
      style={{ "--flag-color": flag.color } as CSSProperties}
    >
      <span
        className="flex size-4 shrink-0 items-center justify-center"
        style={{ color: flag.color }}
      >
        {flag.icon?.svgContent ?
          <InlineSvg svg={flag.icon.svgContent} className="size-4" />
        : <span aria-hidden className="size-2 rounded-full bg-current" />}
      </span>

      <span
        className="min-w-0 flex-1 truncate text-sm leading-5 font-semibold"
        style={{
          color: flag.color,
          fontFamily: flag.fontFamily || "Manrope",
        }}
      >
        {flag.flagName}
      </span>

      {showLevel && (
        <span className="shrink-0 font-unbounded text-sm leading-none tabular-nums">
          <span className="sr-only">{t("level", { current: level, total })}</span>
          <span aria-hidden style={{ color: flag.color }}>
            {level}
          </span>

          <span aria-hidden className="text-zinc-muted">
            /{total}
          </span>
        </span>
      )}
    </Button>
  );
};
