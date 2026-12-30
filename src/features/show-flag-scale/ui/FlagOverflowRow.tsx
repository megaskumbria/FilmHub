"use client";

import { useEffect, type CSSProperties } from "react";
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
      className="group/row h-auto w-full items-center justify-start gap-1 rounded-lg py-2 pr-2.5 pl-0 text-left transition-colors hover:bg-[color-mix(in_srgb,var(--flag-color)_12%,transparent)] focus-visible:bg-[color-mix(in_srgb,var(--flag-color)_12%,transparent)] focus-visible:outline-none"
      style={{ "--flag-color": flag.color } as CSSProperties}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="flex min-w-0 items-center gap-2.5 px-1">
          <span
            className="min-w-0 flex-1 truncate text-sm leading-5 font-semibold"
            style={{ color: flag.color, fontFamily: flag.fontFamily || "Manrope" }}
          >
            {flag.flagName}
          </span>

          {flag.icon?.svgContent && (
            <span style={{ color: flag.color }}>
              <InlineSvg svg={flag.icon.svgContent} className="size-3.5" />
            </span>
          )}

          {showLevel && (
            <span className="shrink-0 font-geologica text-xs leading-none tabular-nums">
              <span aria-hidden style={{ color: flag.color }}>
                {level}
              </span>

              <span aria-hidden className="text-zinc-muted/70">
                /{total}
              </span>
            </span>
          )}
        </span>

        {showLevel && (
          <span aria-hidden className="flex gap-0.5 px-1">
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
      </span>

      <ChevronRight className="-mr-1 size-5 shrink-0 text-zinc-muted/70 transition-[translate,color] duration-150 group-hover/row:translate-x-0.5 group-hover/row:text-foreground" />
    </Button>
  );
};
