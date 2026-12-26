"use client";

import { useCreationFlagStore } from "@/features/creation-flag";
import { useShallow } from "zustand/shallow";
import { type FlagItem, useGetFlags } from "@/shared/hooks";
import { FlagBadge } from "@/entities";

interface Props {
  flagItem: Pick<FlagItem, "flagName" | "color" | "bgOpacity" | "fontFamily" | "icon">;
  showLevelDots?: boolean;
}

export const PreviewFlagBadge = ({ flagItem, showLevelDots }: Props) => {
  const { scale, editingFlagId } = useCreationFlagStore(
    useShallow((state) => ({
      scale: state.flag.scale,
      editingFlagId: state.ui.editingFlagId,
    })),
  );

  const { data: scales = [] } = useGetFlags({ searchQuery: "", sortBy: "default" });
  const currentScale = scales.find((item) => item.id === scale.id);
  const editingFlag = currentScale?.flags.find((item) => item.id === editingFlagId);

  const flagsCount = currentScale?.flagsCount || currentScale?.flags.length || 0;

  const total =
    currentScale ?
      editingFlag ? flagsCount
      : currentScale.flags.length + 1
    : 5;

  const level =
    currentScale ?
      editingFlag ? editingFlag.position + 1
      : total
    : 3;

  return (
    <FlagBadge flagItem={flagItem} level={level} total={total} showLevelDots={showLevelDots} />
  );
};
