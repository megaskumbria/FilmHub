"use client";

import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { CreateCollectionModal } from "@/widgets/create-folder-modal";
import { DeleteFolderModal } from "@/features/delete-folder-modal";
import { Loader2, Settings, Trash2 } from "lucide-react";
import { Collection, useDeleteCollection } from "@/shared/hooks";
import { toast } from "sonner";
import { useTranslations } from "next-intl";

interface Props {
  name: string;
  isHovered: boolean;
  isMyProfile: boolean;
  collection: Collection;
  onModalOpenChange?: (open: boolean) => void;
}

export const FolderMetaBar = ({
  collection,
  name,
  isHovered,
  isMyProfile,
  onModalOpenChange,
}: Props) => {
  const t = useTranslations("collections.delete");
  const { mutate: deleteCollection, isPending: isDeleting } = useDeleteCollection();
  const { id, moviesCount } = collection;

  const handleDeleteCollection = () => {
    deleteCollection(id, {
      onSuccess: () => {
        toast.success(t("deleted"), { position: "bottom-left" });
      },

      onError: () => {
        toast.error(t("failed"), { position: "bottom-left" });
      },
    });
  };

  return (
    <div className="flex min-w-0 items-center justify-between gap-3 bg-surface px-3.5 py-2.5">
      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{name}</span>

      <div className="relative flex h-6 w-10 shrink-0 items-center justify-end">
        <span
          className={cn(
            "text-sm text-zinc-muted tabular-nums transition-opacity duration-200",
            isHovered && isMyProfile ? "opacity-0" : "opacity-100",
          )}
        >
          {moviesCount}
        </span>

        {isMyProfile && (
          <div
            className={cn(
              "absolute inset-y-0 right-0 z-10 flex items-center gap-1 bg-surface transition-opacity duration-200",
              isHovered ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <CreateCollectionModal
              isEditing={true}
              initialData={collection}
              onOpenChange={onModalOpenChange}
            >
              <Button
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className="size-6 rounded-md text-foreground hover:bg-white/10"
              >
                <Settings className="size-4" />
              </Button>
            </CreateCollectionModal>

            <DeleteFolderModal
              collection={collection}
              onConfirm={handleDeleteCollection}
              isDeleting={isDeleting}
              onOpenChange={onModalOpenChange}
            >
              <Button
                disabled={isDeleting}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => e.stopPropagation()}
                className="size-6 rounded-md flex items-center justify-center text-zinc-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                {isDeleting ?
                  <Loader2 className="size-4 animate-spin" />
                : <Trash2 className="size-4" />}
              </Button>
            </DeleteFolderModal>
          </div>
        )}
      </div>
    </div>
  );
};
