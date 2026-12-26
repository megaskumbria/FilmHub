"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/shared/hooks";
import { useQuery } from "@tanstack/react-query";
import {
  collectionQueryOptions,
  collectionMediaQueryOptions,
  useRecordCollectionView,
} from "@/shared/hooks";

interface Args {
  userId: string;
  isMyProfile: boolean;
  collectionId: string;
}

export const useCollectionMedia = ({ userId, isMyProfile, collectionId }: Args) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlCollectionId = searchParams.get("collectionId") || collectionId;
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  const setActiveCollectionId = (nextId: string) => {
    if (nextId === urlCollectionId) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("collectionId", nextId);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const { data: collections = [], isLoading } = useQuery(
    collectionQueryOptions({ userId, isMyCollection: isMyProfile }),
  );

  const resolvedId =
    collections.some((c) => c.id === urlCollectionId) ? urlCollectionId : (
      (collections[0]?.id ?? "")
    );

  const { data: mediaItems = [], isLoading: isLoadingMediaItems } = useQuery(
    collectionMediaQueryOptions({
      collectionId: resolvedId,
      userId,
      searchQuery: debouncedSearchTerm,
    }),
  );

  const { mutate: recordCollectionView } = useRecordCollectionView();

  useEffect(() => {
    if (!resolvedId || isMyProfile) return;
    recordCollectionView(resolvedId);
  }, [resolvedId, isMyProfile]);

  const hasCollectionItems = collections.length > 0;
  const isLoadingMedia = isLoadingMediaItems || isLoading;

  return {
    collections,
    mediaItems,
    isLoading,
    isLoadingMedia,
    hasCollectionItems,
    isMediaEmpty: !isLoadingMedia && mediaItems.length === 0 && hasCollectionItems,
    activeCollectionId: resolvedId,
    setActiveCollectionId,
    searchTerm,
    setSearchTerm,
    debouncedSearchTerm,
  };
};
