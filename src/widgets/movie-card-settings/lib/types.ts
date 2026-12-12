import { BlockKey } from "@/shared/types/movie-card-block-key";

export interface ZoneBlockSubOption {
  id: string;
  label: string;
  storeKey: string;
}

export interface ZoneBlock {
  id: BlockKey;
  label: string;
  subOptions?: ZoneBlockSubOption[];
}

export interface Zones {
  key: ZoneKey;
  label: string;
  dotClass: string;
  tone: ZoneTone;
  blocks: ZoneBlock[];
}

export interface ZoneTone {
  text: string;
  fill: string;
  soft: string;
  cellHover: string;
}

export type ZoneKey = "poster" | "hover" | "body";

export type SelectedSettings = Record<ZoneKey, string[]>;
