import { type ZoneKey, type ZoneTone } from "@/widgets/movie-card-settings/lib/types";

export type Placement = ZoneKey | "hidden";

export interface PlacementColumn {
  key: Placement;
  label: string;
  hint: string;
  tone?: ZoneTone;
}
