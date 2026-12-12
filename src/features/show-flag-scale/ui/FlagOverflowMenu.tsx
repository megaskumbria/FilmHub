"use client";

import { useState, type MouseEvent, type PointerEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { Button, Popover, PopoverContent, PopoverTrigger } from "@/shared/ui";
import { type FlagData } from "@/shared/hooks";
import { flagScaleQueryOptions } from "../lib/useGetFlagsScale";
import { FlagOverflowRow } from "./FlagOverflowRow";
import { FlagScaleContent } from "./FlagScaleContent";

interface OpenScale {
  scaleId: string;
  scaleName: string;
  flagId: string;
}

interface Props {
  flagsData: FlagData[];
  hiddenCount: number;
}

const stopNavigation = (event: MouseEvent | PointerEvent) => {
  event.stopPropagation();
};

export const FlagOverflowMenu = ({ flagsData, hiddenCount }: Props) => {
  const t = useTranslations("flags");
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<OpenScale | null>(null);

  const totalFlags = flagsData.reduce((sum, scale) => sum + scale.flags.length, 0);

  const prefetchScale = (scaleId: string) => {
    void queryClient.prefetchQuery(flagScaleQueryOptions(scaleId));
  };

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);

    if (!nextOpen) {
      setActive(null);
      return;
    }

    for (const scale of flagsData) prefetchScale(scale.id);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="glass"
          size="none"
          className="h-full max-w-full shrink-0 self-stretch gap-0 rounded-sm px-2 py-1 text-xs leading-none font-semibold whitespace-nowrap tabular-nums"
          onClick={stopNavigation}
          onPointerDown={stopNavigation}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") event.stopPropagation();
          }}
        >
          +{hiddenCount}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        side="top"
        align="start"
        sideOffset={8}
        collisionPadding={12}
        onClick={stopNavigation}
        onEscapeKeyDown={(event) => {
          if (!active) return;
          event.preventDefault();
          setActive(null);
        }}
        className="max-h-[min(24rem,70vh)] w-76 max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-2xl drawer-scroll border-border bg-surface-elevated p-0 shadow-popover"
      >
        {active ?
          <FlagScaleContent
            scaleId={active.scaleId}
            scaleName={active.scaleName}
            currentFlagId={active.flagId}
            onBack={() => setActive(null)}
          />
        : <div className="flex flex-col">
            <header className="sticky top-0 z-1 flex items-center justify-between gap-3 border-b border-white/6 bg-surface-elevated/95 px-4 py-3 backdrop-blur">
              <span className="text-sm font-semibold text-foreground">{t("allFlags")}</span>
              <span className="rounded-full bg-white/6 px-2 py-0.5 font-unbounded text-[11px] leading-none text-zinc-muted tabular-nums">
                {totalFlags}
              </span>
            </header>

            <div className="flex flex-col gap-1 p-1.5">
              {flagsData.map((scale) => {
                if (scale.flags.length === 0) return null;

                const scaleName = scale.scaleName || t("scaleName");

                return (
                  <section key={scale.id} className="flex flex-col">
                    <h4 className="truncate px-2.5 pt-2 pb-0.5 text-[10px] leading-4 font-bold tracking-[0.14em] text-zinc-muted uppercase">
                      {scaleName}
                    </h4>

                    <ul className="flex flex-col">
                      {scale.flags.map((flag) => (
                        <li key={flag.id}>
                          <FlagOverflowRow
                            flag={flag}
                            total={scale.flagsCount}
                            onPrefetch={() => prefetchScale(scale.id)}
                            onOpen={() => {
                              setActive({
                                scaleId: scale.id,
                                scaleName,
                                flagId: flag.id,
                              });
                            }}
                          />
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          </div>
        }
      </PopoverContent>
    </Popover>
  );
};
