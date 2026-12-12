import { type BlockKey } from "@/shared/types/movie-card-block-key";
import { type Layout } from "@/shared/stores/movie-card-layout";
import { type Placement } from "../types";

const HIDDEN = "hidden" as const;

export const findPlacement = (layout: Layout, blockId: BlockKey): Placement => {
  const zone = (Object.keys(layout) as Exclude<Placement, "hidden">[]).find((key) =>
    layout[key].includes(blockId),
  );

  return zone ?? HIDDEN;
};
