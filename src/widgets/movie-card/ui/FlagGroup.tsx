"use client";

import { BlockPlacement } from "../model/cardBlocksMap";
import { FlagWithScale } from "@/widgets/movie-card";
import { useCreationFlagStore } from "@/features/creation-flag";
import { useShallow } from "zustand/shallow";
import { type FlagData } from "@/shared/hooks";
import { cn } from "@/shared/lib/utils";
import { FlagLine } from "./FlagLine";
import { PreviewFlagBadge } from "./PreviewFlagBadge";
import { useTranslations } from "next-intl";

interface Props {
  flagsData: FlagData[];

  hoverHeight?: number;
  hasHover?: boolean;
  placement?: BlockPlacement;
  showScales?: boolean;
  showLevelDots?: boolean;
  isPreview?: boolean;
}

export const FlagGroup = ({
  hoverHeight = 0,
  hasHover,
  placement,
  showScales = true,
  showLevelDots = true,
  isPreview = false,
  flagsData,
}: Props) => {
  const t = useTranslations("flags");
  const { flag } = useCreationFlagStore(
    useShallow((state) => ({
      flag: state.flag,
    })),
  );

  const { flagName, selectedColor, selectedFont, selectedIcon, scale, bgOpacity } = flag;

  const flagItem = {
    flagName: flagName || t("newFlag"),
    color: selectedColor,
    fontFamily: selectedFont,
    bgOpacity,
    icon: selectedIcon,
  };

  const shouldLift = placement === "poster" && hasHover;

  return (
    <div
      className={cn(
        "w-full min-w-0 translate-y-0 transition-transform duration-300 ease-out",
        isPreview && "flex flex-wrap gap-1.5",
      )}
      style={{ transform: shouldLift ? `translateY(-${hoverHeight}px)` : undefined }}
    >
      {isPreview ?
        <FlagWithScale scaleName={scale.name.trim() || t("scaleName")} showScale={showScales}>
          <PreviewFlagBadge flagItem={flagItem} showLevelDots={showLevelDots} />
        </FlagWithScale>
      : <FlagLine flagsData={flagsData} showScales={showScales} showLevelDots={showLevelDots} />}
    </div>
  );
};
