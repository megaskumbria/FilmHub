"use client";

import {
  MediaCard,
  CollectionsToolbar,
  UserCollections,
  ProfileHeader,
  EmptyStateCollectionFilms,
} from "@/widgets";
import { CardShirt } from "@/shared/ui";
import { useMovieCardLayout } from "@/shared/stores/movie-card-layout";
import { FloatingEditBar } from "@/features";
import { useAuthStore } from "@/features/auth";
import { useCollectionMedia, useCollectionEdit } from "@/widgets/user-collections";

interface Props {
  userId: string;
  isMyCollection: boolean;
  collectionId: string;
}

export const CollectionsClient = ({ userId, isMyCollection, collectionId }: Props) => {
  const { user, hasHydrated } = useAuthStore();
  const isMyProfile = hasHydrated ? user.id === userId : isMyCollection;

  const { layout, blockOptions } = useMovieCardLayout();

  const {
    collections,
    mediaItems,
    isLoading,
    isLoadingMedia,
    hasCollectionItems,
    isMediaEmpty,
    activeCollectionId,
    setActiveCollectionId,
    searchTerm,
    setSearchTerm,
    debouncedSearchTerm,
  } = useCollectionMedia({ userId, isMyProfile, collectionId });

  const {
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
  } = useCollectionEdit({
    mediaItems,
    activeCollectionId,
    isMyProfile,
  });

  return (
    <div className="max-w-410 min-h-screen w-full mx-auto px-4 md:px-6 pt-20 pb-16">
      <ProfileHeader isMyProfile={isMyProfile} userId={userId} />

      <UserCollections
        isMyProfile={isMyProfile}
        userId={userId}
        setActiveCollectionId={setActiveCollectionId}
        activeCollectionId={activeCollectionId}
        hasCollectionItems={hasCollectionItems}
        collections={collections}
        isPending={isLoading}
      />

      {hasCollectionItems && (
        <CollectionsToolbar
          isMyProfile={isMyProfile}
          userId={userId}
          activeCollectionId={activeCollectionId}
          isEditMode={isEditMode}
          onToggleEditMode={toggleEditMode}
          isLoading={isLoading}
          collections={collections}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      )}

      {isMediaEmpty ?
        <EmptyStateCollectionFilms isMyProfile={isMyProfile} searchQuery={debouncedSearchTerm} />
      : <ul className="grid grid-cols-1 gap-3 min-[375px]:grid-cols-2 min-[800px]:grid-cols-3 min-[1024px]:grid-cols-4 min-[1024px]:gap-4 min-[1290px]:grid-cols-5">
          {isLoadingMedia ?
            Array.from({ length: 5 }).map((_, i) => (
              <li key={`card-shirt-${i}`}>
                <CardShirt />
              </li>
            ))
          : mediaItems.map((media) => (
              <li key={media.id}>
                <MediaCard
                  cardWidth={310}
                  media={media}
                  layout={layout}
                  blockOptions={blockOptions}
                  mode={mode}
                  onCheckedChange={handleCheckedChange}
                  isChecked={selectedIds.has(media.id)}
                />
              </li>
            ))
          }
        </ul>
      }

      <FloatingEditBar
        isEditMode={isEditMode}
        selectedCountsMedia={selectedIds.size}
        totalCountsMedia={totalCountsMedia}
        isAllSelected={isAllSelected}
        onSelectAll={handleSelectAllMedia}
        onConfirmDelete={confirmDeleteMedia}
        isDeleteConfirmOpen={isDeleteConfirmOpen}
        onDeleteConfirmOpenChange={(open) => {
          if (open) handleDeleteMedia();
          else if (!isDeleting) setIsDeleteConfirmOpen(false);
        }}
        onClose={toggleEditMode}
        isDeleting={isDeleting}
      />
    </div>
  );
};
