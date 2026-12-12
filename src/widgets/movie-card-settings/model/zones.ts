import { ZoneBlock, ZoneBlockSubOption, Zones } from "../lib/types";

const FLAG_SUB_OPTIONS: ZoneBlockSubOption[] = [
  { id: "scales", label: "Scales", storeKey: "showScales" },
  { id: "levels", label: "Levels", storeKey: "showLevelDots" },
];

const COMMON_BLOCKS: ZoneBlock[] = [
  { id: "title", label: "Title" },
  { id: "description", label: "Description" },
  { id: "genres", label: "Genres" },
  { id: "flags", label: "Flags", subOptions: FLAG_SUB_OPTIONS },
];

export const ZONES: Zones[] = [
  {
    key: "poster",
    label: "POSTER",
    dotClass: "bg-blue-400",
    tone: {
      text: "text-blue-300",
      fill: "bg-blue-400",
      soft: "bg-blue-400/12 border-blue-400/40",
      cellHover: "group-hover/cell:border-transparent group-hover/cell:bg-blue-400",
    },
    blocks: [...COMMON_BLOCKS, { id: "rating", label: "Rating" }],
  },
  {
    key: "hover",
    label: "HOVER",
    dotClass: "bg-accent",
    tone: {
      text: "text-violet-300",
      fill: "bg-accent",
      soft: "bg-accent/14 border-accent/45",
      cellHover: "group-hover/cell:border-transparent group-hover/cell:bg-accent",
    },
    blocks: COMMON_BLOCKS,
  },
  {
    key: "body",
    label: "BODY",
    dotClass: "bg-emerald-accent",
    tone: {
      text: "text-emerald-300",
      fill: "bg-emerald-accent",
      soft: "bg-emerald-accent/12 border-emerald-accent/40",
      cellHover: "group-hover/cell:border-transparent group-hover/cell:bg-emerald-accent",
    },
    blocks: COMMON_BLOCKS,
  },
];

export const ALL_BLOCKS: ZoneBlock[] = [...COMMON_BLOCKS, { id: "rating", label: "Rating" }];
