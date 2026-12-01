"use client";

import { BlockPlacement } from "../model/cardBlocksMap";

interface GenresProps {
  genres: string[];
  hoverHeight?: number;
  hasHover?: boolean;
  placement?: BlockPlacement;
}

export const Genres = ({
  genres,
  hoverHeight = 0,
  hasHover,
  placement = "poster",
}: GenresProps) => {
  const items = genres?.filter((genre) => genre.trim()) ?? [];
  const shouldLift = placement === "poster" && hasHover;

  return (
    <div
      className="flex h-7 shrink-0 flex-wrap gap-1 overflow-hidden translate-y-0 transition-transform duration-300 ease-out"
      style={{ transform: shouldLift ? `translateY(-${hoverHeight}px)` : undefined }}
    >
      {items.map((genre, index) => (
        <span
          className="inline-block max-w-full min-w-0 truncate rounded-full border border-white/5 bg-white/5 px-2 py-1.5 text-xs font-medium leading-none tracking-wide text-muted"
          key={index}
        >
          {genre}
        </span>
      ))}
    </div>
  );
};
