"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui";
import { Plus } from "lucide-react";
import { CreateCollectionModal, EmptyStateCollection } from "@/widgets";
import { FolderSkeleton } from "@/entities";
import { ReorderCollections } from "@/features";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { type Collection } from "@/shared/hooks";
import { CollectionsCarousel } from "./CollectionsCarousel";

interface Props {
  setActiveCollectionId: (collectionId: string) => void;
  activeCollectionId: string;
  isMyProfile: boolean;
  userId: string;
  collections: Collection[];
  isPending: boolean;
  hasCollectionItems: boolean;
}

export const UserCollections = ({
  isMyProfile,
  userId,
  collections,
  setActiveCollectionId,
  activeCollectionId,
  isPending,
  hasCollectionItems,
}: Props) => {
  const t = useTranslations("collections.list");

  const orderedCollections = [...collections].sort((a, b) => a.position - b.position);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <>
      {!hasCollectionItems ?
        <EmptyStateCollection isMyProfile={isMyProfile} userId={userId} />
      : <section>
          <div className="flex items-center justify-between mb-5 pt-5">
            <h2 className="text-lg font-semibold text-foreground">
              {isMyProfile ? t("mine") : t("theirs")}
            </h2>

            {isMyProfile && (
              <CreateCollectionModal isEditing={false}>
                <Button variant="accent" size="sm" className="rounded-lg gap-2">
                  <Plus className="size-4" />
                  <span className="text-sm font-medium">{t("create")}</span>
                </Button>
              </CreateCollectionModal>
            )}
          </div>

          {isPending ?
            <div className="flex gap-x-2.5 w-full">
              {Array.from({ length: 5 }).map((_, index) => (
                <FolderSkeleton isMyProfile={isMyProfile} key={index} />
              ))}
            </div>
          : isMyProfile ?
            <ReorderCollections
              userId={userId}
              collections={orderedCollections}
              activeCollectionId={activeCollectionId}
              setActiveCollectionId={setActiveCollectionId}
              swiperRef={swiperRef}
            >
              <CollectionsCarousel
                swiperRef={swiperRef}
                collections={orderedCollections}
                isMyProfile={isMyProfile}
                userId={userId}
                activeCollectionId={activeCollectionId}
                setActiveCollectionId={setActiveCollectionId}
              />
            </ReorderCollections>
          : <CollectionsCarousel
              swiperRef={swiperRef}
              collections={orderedCollections}
              isMyProfile={isMyProfile}
              userId={userId}
              activeCollectionId={activeCollectionId}
              setActiveCollectionId={setActiveCollectionId}
            />
          }
        </section>
      }
    </>
  );
};
