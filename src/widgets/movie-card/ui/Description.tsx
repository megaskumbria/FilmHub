"use client";

import { useTranslations } from "next-intl";
import { BlockPlacement } from "../model/cardBlocksMap";

interface DescriptionProps {
  description?: string | null;
  hoverHeight?: number;
  hasHover?: boolean;
  placement?: BlockPlacement;
}

export const Description = ({
  description,
  hoverHeight = 0,
  hasHover,
  placement = "poster",
}: DescriptionProps) => {
  const t = useTranslations("movie.card");
  const shouldLift = placement === "poster" && hasHover;
  const text = description?.trim() ?? "";
  const isEmpty = text.length === 0;

  return (
    <p
      className="relative line-clamp-3 h-12 shrink-0 overflow-hidden text-xs text-justify translate-y-0 transition-transform duration-300 ease-out"
      style={{ transform: shouldLift ? `translateY(-${hoverHeight}px)` : undefined }}
    >
      {isEmpty ? t("noDescription") : text}
    </p>
  );
};
