"use client";

import { useCallback } from "react";
import { useSortable } from "@dnd-kit/react/sortable";
import { RestrictToHorizontalAxis } from "@dnd-kit/abstract/modifiers";
import { type Collection } from "@/shared/hooks";
import { CollectionFolder } from "@/entities";

interface Props {
  collection: Collection;
  index: number;
  userId: string;
  activeCollectionId: string;
  setActiveCollectionId: (collectionId: string) => void;
}

export const SortableCollection = ({
  collection,
  index,
  userId,
  activeCollectionId,
  setActiveCollectionId,
}: Props) => {
  const { ref, handleRef, isDragging } = useSortable({
    id: collection.id,
    index,
    group: userId,
    type: userId,
    accept: userId,
    modifiers: [RestrictToHorizontalAxis],
  });

  const bindSlide = useCallback(
    (node: HTMLElement | null) => {
      ref(node?.closest(".swiper-slide") ?? null);
    },
    [ref],
  );

  return (
    <div ref={bindSlide} className={isDragging ? "opacity-0" : undefined}>
      <CollectionFolder
        isMyProfile
        collection={collection}
        activeCollectionId={activeCollectionId}
        setActiveCollectionId={setActiveCollectionId}
        dragHandleRef={handleRef}
        isDragging={isDragging}
      />
    </div>
  );
};
