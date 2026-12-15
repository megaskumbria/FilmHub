"use client";

import { type ReactNode, type RefObject } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import type { Swiper as SwiperType } from "swiper";
import { DragDropProvider, DragOverlay, type DragEndEvent } from "@dnd-kit/react";
import { Feedback } from "@dnd-kit/dom";
import { isSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";
import { type Collection } from "@/shared/hooks";
import { useReorderCollections } from "../lib/useReorderCollections";
import { CollectionFolder } from "@/entities";

interface Props {
  userId: string;
  collections: Collection[];
  activeCollectionId: string;
  setActiveCollectionId: (collectionId: string) => void;
  swiperRef: RefObject<SwiperType | null>;
  children: ReactNode;
}

export const ReorderCollections = ({
  userId,
  collections,
  activeCollectionId,
  setActiveCollectionId,
  swiperRef,
  children,
}: Props) => {
  const t = useTranslations("collections.list");
  const { mutate: reorderCollections } = useReorderCollections();

  const handleDragEnd = (event: DragEndEvent) => {
    if (swiperRef.current) swiperRef.current.allowTouchMove = true;
    if (event.canceled) return;

    const { source } = event.operation;
    if (!isSortable(source)) return;

    const next = move(collections, event);
    const collectionIds = next.map((collection) => collection.id);
    if (collectionIds.every((id, index) => id === collections[index]?.id)) return;

    const suspended = event.suspend();
    reorderCollections(
      { userId, collectionIds },
      {
        onError: () => toast.error(t("reorderFailed"), { position: "bottom-left" }),
      },
    );
    requestAnimationFrame(() => suspended.resume());
  };

  return (
    <DragDropProvider
      onDragStart={() => {
        if (swiperRef.current) swiperRef.current.allowTouchMove = false;
      }}
      onDragEnd={handleDragEnd}
      plugins={(defaults) =>
        defaults.map((plugin) =>
          plugin === Feedback ? Feedback.configure({ dropAnimation: null }) : plugin,
        )
      }
    >
      {children}

      <DragOverlay>
        {(source) => {
          const collection = collections.find((item) => item.id === source.id);
          if (!collection) return null;

          return (
            <CollectionFolder
              isMyProfile
              collection={collection}
              activeCollectionId={activeCollectionId}
              setActiveCollectionId={setActiveCollectionId}
              isDragging
            />
          );
        }}
      </DragOverlay>
    </DragDropProvider>
  );
};
