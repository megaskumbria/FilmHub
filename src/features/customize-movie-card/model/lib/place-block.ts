import { type BlockKey } from "@/shared/types/movie-card-block-key";
import { type Layout } from "@/shared/stores/movie-card-layout";
import { type ZoneKey } from "@/widgets/movie-card-settings/lib/types";
import { type Placement } from "../types";

const ZONE_KEYS: ZoneKey[] = ["poster", "hover", "body"];

export const placeBlock = (layout: Layout, blockId: BlockKey, placement: Placement): Layout => {
  const nextLayout = { ...layout };

  ZONE_KEYS.forEach((key) => {
    nextLayout[key] = nextLayout[key].filter((id) => id !== blockId);
  });

  if (placement !== "hidden") {
    nextLayout[placement] = [...nextLayout[placement], blockId];
  }

  return nextLayout;
};
