"use client";

import { Button } from "@/shared/ui";
import Image from "next/image";
import { Eye, EyeOff } from "lucide-react";
import { IconGripVertical } from "@tabler/icons-react";
import { useState } from "react";
import { FolderMetaBar } from "@/features";
import { Collection } from "@/shared/hooks";
import { ICONS } from "@/widgets/create-folder-modal/model/icons";
import { Skeleton } from "@/shared/ui";

interface Props {
  isMyProfile: boolean;
  collection: Collection;
  activeCollectionId: string;
  setActiveCollectionId: (collectionId: string) => void;
  dragHandleRef?: (element: Element | null) => void;
  isDragging?: boolean;
}

export const CollectionFolder = ({
  isMyProfile,
  collection,
  activeCollectionId,
  setActiveCollectionId,
  dragHandleRef,
  isDragging,
}: Props) => {
  const [hoveredFolderId, setHoveredFolderId] = useState<string | null>(null);
  const [loadedPosters, setLoadedPosters] = useState<Record<string, true>>({});

  const markPosterLoaded = (src: string) => {
    setLoadedPosters((current) => (current[src] ? current : { ...current, [src]: true }));
  };

  const { id, iconName, collectionName, posters, isVisible, colorHex } = collection;
  const visiblePosters = posters.slice(0, 3);

  const Icon = ICONS.find((i) => i.iconName === iconName)?.icon;

  const isActive = activeCollectionId === id;
  const isHovered = hoveredFolderId === id;

  const fanOut = [
    { x: -26, rot: -8, scale: 0.88 },
    { x: 0, rot: 0, scale: 0.96 },
    { x: 26, rot: 8, scale: 0.88 },
  ];

  const stacked = [
    { x: 0, rot: 0, scale: 0.92 },
    { x: 0, rot: 0, scale: 0.92 },
    { x: 0, rot: 0, scale: 0.92 },
  ];

  const posterTransforms = isHovered || isActive ? fanOut : stacked;

  const shouldTransform = visiblePosters.length > 1;

  return (
    <div
      key={id}
      className="relative min-w-0 pt-3"
      onPointerDown={(event) => {
        if (!event.currentTarget.contains(event.target as Node)) return;
        setHoveredFolderId(null);
      }}
      onMouseEnter={(event) => {
        if (event.buttons !== 0) return;
        setHoveredFolderId(id);
      }}
      onMouseLeave={() => setHoveredFolderId(null)}
    >
      <div
        className="absolute top-0 left-4 h-3 w-16 rounded-t-md border-t border-l border-r bg-surface transition-colors duration-300"
        style={{
          borderColor: isActive ? `${colorHex}99` : `${colorHex}4D`,
        }}
      />

      <div
        onClick={(event) => {
          if (!event.currentTarget.contains(event.target as Node)) return;
          setActiveCollectionId(id);
        }}
        className="relative flex h-auto w-full min-w-0 cursor-pointer flex-col items-stretch gap-0 overflow-hidden rounded-b-xl rounded-tr-xl border p-0 shadow-lg transition-all duration-300"
        style={{
          borderColor: isActive ? `${colorHex}99` : `${colorHex}4D`,
          boxShadow: isActive ? `0 4px 20px ${colorHex}66` : undefined,
        }}
      >
        <div className="relative h-36 bg-surface overflow-hidden">
          {visiblePosters.map((src, i) => {
            const { x, rot, scale } = posterTransforms[i];

            return (
              <div
                key={i}
                className="absolute inset-0 flex items-center justify-center"
                style={{ zIndex: i === 1 ? 20 : 10 }}
              >
                <div
                  className="relative w-20 h-28 rounded-md overflow-hidden shadow-xl ring-1 ring-white/10 transition-all duration-350 ease-out"
                  style={{
                    transform:
                      shouldTransform ?
                        `translateX(${x}px) rotate(${rot}deg) scale(${scale})`
                      : `scale(0.92)`,
                  }}
                >
                  {!loadedPosters[src] && (
                    <Skeleton
                      aria-hidden
                      className="absolute inset-0 size-auto rounded-none"
                      style={{
                        background: `linear-gradient(165deg, color-mix(in srgb, ${colorHex} 36%, #1a1522), #121016)`,
                      }}
                    />
                  )}

                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="80px"
                    onLoad={(event) => {
                      event.currentTarget
                        .decode()
                        .catch(() => {})
                        .finally(() => markPosterLoaded(src));
                    }}
                    onError={() => markPosterLoaded(src)}
                    className={`object-cover transition-opacity duration-300 ${
                      loadedPosters[src] ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </div>
              </div>
            );
          })}

          <div
            className="absolute inset-0 opacity-60"
            style={{
              background: `linear-gradient(to top, color-mix(in srgb, ${colorHex} 30%, black) 0%, color-mix(in srgb, ${colorHex} 15%, black) 100%)`,
            }}
          />

          <div className="flex gap-2 items-center absolute top-2.5 left-2.5">
            <div className="size-7 rounded-lg bg-black/40 flex items-center justify-center ring-1 ring-white/10">
              {Icon && <Icon className="size-4" style={{ color: colorHex }} />}
            </div>

            {isMyProfile && (
              <Button className="size-7 rounded-lg bg-black/40 flex items-center justify-center ring-1 ring-white/10">
                {isVisible ?
                  <Eye className="size-4" />
                : <EyeOff className="size-4" />}
              </Button>
            )}
          </div>

          {(dragHandleRef || isDragging) && (
            <span
              ref={dragHandleRef}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
              className={`swiper-no-swiping absolute top-2.5 right-2.5 z-30 flex size-7 touch-none items-center justify-center rounded-lg ring-1 ring-white/10 ${
                isDragging ?
                  "cursor-grabbing bg-white/5"
                : "cursor-grab bg-black/40 active:cursor-grabbing"
              }`}
            >
              <IconGripVertical className="size-4" />
            </span>
          )}
        </div>

        <FolderMetaBar
          collection={collection}
          name={collectionName}
          isHovered={isHovered}
          isMyProfile={isMyProfile}
          onModalOpenChange={() => setHoveredFolderId(null)}
        />
      </div>
    </div>
  );
};
