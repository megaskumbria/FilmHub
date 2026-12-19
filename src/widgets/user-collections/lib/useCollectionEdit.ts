"use client";

import { useEffect } from "react";
import { useState } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { type Media } from "@/shared/stores/movie-catalog";
import { useDeleteMediaFromCollection } from "@/shared/hooks";

interface Args {
  mediaItems: Media[];
  activeCollectionId: string;
  isMyProfile: boolean;
}

export const useCollectionEdit = ({ mediaItems, activeCollectionId, isMyProfile }: Args) => {
  const t = useTranslations("collections.editBar");
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set<number>());
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  const { mutate: deleteMedia, isPending: isDeleting } = useDeleteMediaFromCollection();

  const totalCountsMedia = mediaItems.length;
  const isAllSelected = selectedIds.size === totalCountsMedia && totalCountsMedia > 0;

  const mode =
    !isMyProfile ? "add-collection"
    : isEditMode ? "edit-collection"
    : "add-flag";

  const toggleEditMode = () => {
    setIsEditMode((prev) => {
      if (prev) {
        setIsDeleteConfirmOpen(false);
        setTimeout(() => setSelectedIds(new Set()), 300);
      }
      return !prev;
    });
  };

  useEffect(() => {
    setSelectedIds(new Set());
    setIsDeleteConfirmOpen(false);
  }, [activeCollectionId]);

  const handleCheckedChange = (id: number, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      checked ? next.add(id) : next.delete(id);
      return next;
    });
  };

  const handleSelectAllMedia = () => {
    if (isAllSelected) {
      setSelectedIds(new Set());
      return;
    }
    setSelectedIds(new Set(mediaItems.map((m) => m.id)));
  };

  const handleDeleteMedia = () => {
    if (selectedIds.size === 0) return;
    setIsDeleteConfirmOpen(true);
  };

  const confirmDeleteMedia = () => {
    deleteMedia(
      {
        mediaIds: [...selectedIds],
        collectionId: activeCollectionId,
      },
      {
        onSuccess: () => {
          setSelectedIds(new Set());
          setIsDeleteConfirmOpen(false);
        },
        onError: () => {
          toast.error(t("removeFailed"), { position: "bottom-left" });
        },
      },
    );
  };

  return {
    isEditMode,
    selectedIds,
    isAllSelected,
    totalCountsMedia,
    isDeleting,
    isDeleteConfirmOpen,
    setIsDeleteConfirmOpen,
    mode,
    toggleEditMode,
    handleCheckedChange,
    handleSelectAllMedia,
    handleDeleteMedia,
    confirmDeleteMedia,
  };
};
