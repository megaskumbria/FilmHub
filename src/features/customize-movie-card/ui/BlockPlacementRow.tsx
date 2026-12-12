"use client";

import { type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { AlignLeft, EyeOff, Flag, Star, Tags, Type } from "lucide-react";
import { RadioGroup, RadioGroupItem, Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { useMovieCardLayout } from "@/shared/stores/movie-card-layout";
import { type BlockKey } from "@/shared/types/movie-card-block-key";
import { type ZoneBlock } from "@/widgets/movie-card-settings/lib/types";
import { findPlacement } from "../model/lib/find-placement";
import { placeBlock } from "../model/lib/place-block";
import { type Placement, type PlacementColumn } from "../model/types";

const BLOCK_ICONS: Record<BlockKey, ReactNode> = {
  title: <Type />,
  description: <AlignLeft />,
  genres: <Tags />,
  flags: <Flag />,
  rating: <Star />,
};

interface Props {
  block: ZoneBlock;
  columns: PlacementColumn[];
  isLast: boolean;
}

export const BlockPlacementRow = ({ block, columns, isLast }: Props) => {
  const t = useTranslations("settings.card");

  const { layout, setLayout } = useMovieCardLayout();

  const placement = findPlacement(layout, block.id);
  const posterOnly = block.id === "rating";

  const handlePlace = (next: Placement) => {
    setLayout(placeBlock(layout, block.id, next));
  };

  return (
    <RadioGroup
      value={placement}
      onValueChange={(value) => handlePlace(value as Placement)}
      orientation="horizontal"
      className={cn(
        "gap-0 group/row px-2 py-1.5 transition-colors hover:bg-white/2 grid grid-cols-[minmax(6.5rem,1fr)_repeat(4,minmax(3.25rem,4.75rem))] items-center",
        isLast && "rounded-b-2xl",
      )}
    >
      <div className="flex min-w-0 items-center gap-2.5 pl-2">
        <span
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-lg border transition-colors [&_svg]:size-3.5",
            placement === "hidden" ?
              "border-white/6 text-zinc-muted/60"
            : "border-white/10 bg-white/4 text-foreground",
          )}
        >
          {BLOCK_ICONS[block.id]}
        </span>

        <span
          className={cn(
            "min-w-0 truncate text-sm font-medium transition-colors",
            placement === "hidden" ? "text-zinc-muted" : "text-foreground",
          )}
        >
          {t(`short.${block.id}`)}
        </span>
      </div>

      {columns.map(({ key, tone }) => {
        const isDisabled = posterOnly && key !== "poster" && key !== "hidden";
        const isActive = placement === key;

        const mark =
          isActive ?
            <motion.span
              layoutId={`placement-${block.id}`}
              transition={{ type: "spring", stiffness: 520, damping: 36 }}
              className={cn(
                "flex h-7 w-full max-w-12 items-center justify-center rounded-full border",
                tone ? tone.soft : "border-white/12 bg-white/5",
              )}
            >
              {tone ?
                <span className={cn("size-2 rounded-full", tone.fill)} />
              : <EyeOff className="size-3.5 text-zinc-muted" />}
            </motion.span>
          : isDisabled ? <span className="h-px w-3 bg-white/10" />
          : <span
              className={cn(
                "size-3 rounded-full border border-white/15 transition-[scale,border-color,background-color] duration-150 group-hover/cell:scale-125",
                tone ? tone.cellHover : "group-hover/cell:border-white/40",
              )}
            />;

        return isDisabled ?
            <Tooltip key={key}>
              <TooltipTrigger asChild>
                <span className="flex h-11 cursor-help">
                  <RadioGroupItem
                    value={key}
                    disabled
                    className="group/cell pointer-events-none relative flex h-11 w-full items-center justify-center rounded-xl"
                  >
                    {mark}
                  </RadioGroupItem>
                </span>
              </TooltipTrigger>

              <TooltipContent>
                <p className="text-sm">{t("onlyPoster")}</p>
              </TooltipContent>
            </Tooltip>
          : <RadioGroupItem
              key={key}
              value={key}
              className="group/cell relative flex h-11 items-center justify-center rounded-xl focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              {mark}
            </RadioGroupItem>;
      })}
    </RadioGroup>
  );
};
