"use client";

import { useTranslations } from "next-intl";
import {
  BlockOptions,
  BlockPlacementRow,
  ResetCardLayout,
  type PlacementColumn,
} from "@/features/customize-movie-card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { ALL_BLOCKS, ZONES } from "../model/zones";
import { ZoneGlyph } from "./ZoneGlyph";

interface Props {
  isModal: boolean;
}

export const ZonesPanel = ({ isModal }: Props) => {
  const t = useTranslations("settings.card");

  const columns: PlacementColumn[] = [
    ...ZONES.map(({ key, tone }) => ({ key, label: t(key), hint: t(`zoneHints.${key}`), tone })),
    { key: "hidden", label: t("hidden"), hint: t("zoneHints.hidden") },
  ];

  return (
    <section
      className={cn(
        "flex min-h-0 flex-col bg-surface/60",
        isModal ? "border-r border-border" : "md:border-r md:border-border",
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 px-5 pt-6 pb-5 sm:px-7">
        <div className="min-w-0 max-w-sm">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-zinc-muted uppercase">
            {t("zones")}
          </p>

          <h2 className="mt-2 font-unbounded text-lg font-semibold leading-tight tracking-tight text-foreground sm:text-xl">
            {t("boardTitle")}
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-zinc-muted">{t("oneZone")}</p>
        </div>

        <ResetCardLayout />
      </header>

      <div
        className={cn(
          "flex-1 overflow-y-auto px-3 pb-6 sm:px-5",
          isModal ? "scrollbar-none" : "drawer-scroll",
        )}
      >
        <div className="rounded-2xl border border-white/6 bg-background/50">
          <div className="grid grid-cols-[minmax(6.5rem,1fr)_repeat(4,minmax(3.25rem,4.75rem))] items-center sticky top-0 z-1 rounded-t-2xl border-b border-white/6 bg-background/95 px-2 py-3 backdrop-blur">
            <span className="pl-2 text-[11px] font-semibold tracking-[0.16em] text-zinc-muted/70 uppercase">
              {t("block")}
            </span>

            {columns.map(({ key, label, hint }) => (
              <Tooltip key={key}>
                <TooltipTrigger asChild>
                  <span className="flex cursor-help flex-col items-center gap-1.5 text-center">
                    <ZoneGlyph zone={key} />
                    <span className="max-w-full truncate text-[11px] font-medium text-zinc-muted">
                      {label}
                    </span>
                  </span>
                </TooltipTrigger>

                <TooltipContent>
                  <p className="text-sm">{hint}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>

          {ALL_BLOCKS.map((block, index) => (
            <div
              key={block.id}
              className={cn(index < ALL_BLOCKS.length - 1 && "border-b border-white/5")}
            >
              <BlockPlacementRow
                block={block}
                columns={columns}
                isLast={index === ALL_BLOCKS.length - 1}
              />
              <BlockOptions block={block} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
