import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui";
import { Plus } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { CreateCollectionModal } from "@/widgets";
import { EMPTY_STATE_COLLECTION_PREVIEWS } from "../model/emptyStateCollection";
import { EmptyStateVisitorCollections } from "./EmptyStateVisitorCollections";

const previewCardWidth =
  "min-w-0 w-[calc((100%-0.75rem)/3)] max-w-52 sm:w-[calc((100%-1.25rem)/3)] lg:w-[calc((100%-3rem)/5)]";

interface Props {
  isMyProfile: boolean;
  userId: string;
}

export const EmptyStateCollection = ({ isMyProfile, userId }: Props) => {
  const t = useTranslations("collections.emptyState");

  if (!isMyProfile) return <EmptyStateVisitorCollections userId={userId} />;

  return (
    <div className="overflow-x-clip pt-8 pb-2 sm:pt-14 lg:pt-20">
      <div className="flex items-end justify-center gap-1.5 px-0.5 select-none sm:gap-2.5 sm:px-2 lg:gap-3 lg:px-6 xl:px-10">
        {EMPTY_STATE_COLLECTION_PREVIEWS.map((item, i) =>
          item === null ?
            <CreateCollectionModal key={i} isEditing={false}>
              <Button
                variant="transparent"
                size="none"
                className={cn(
                  previewCardWidth,
                  "group relative flex-col items-stretch pt-2.5 transition-all duration-200 sm:pt-3",
                )}
              >
                <div className="absolute top-0 left-2.5 h-2.5 w-10 rounded-t-md border-t border-l border-r border-dashed border-border bg-surface transition-colors duration-200 group-hover:border-foreground/30 sm:left-4 sm:h-3 sm:w-16" />

                <div className="w-full overflow-hidden rounded-b-xl rounded-tr-xl border border-dashed border-border transition-colors duration-200 group-hover:border-foreground/30">
                  <div className="relative flex h-24 items-center justify-center bg-surface-elevated sm:h-28 lg:h-34">
                    <span className="flex size-8 items-center justify-center rounded-full border border-border text-foreground/70 transition-all duration-200 group-hover:border-foreground/40 group-hover:bg-surface-subtle group-hover:text-foreground sm:size-9">
                      <Plus className="size-3.5 sm:size-4" />
                    </span>
                  </div>

                  <div className="flex items-center bg-surface-subtle px-2 py-2 sm:px-3 sm:py-2.5">
                    <span className="line-clamp-2 text-left text-xs leading-snug font-medium text-foreground/70 transition-colors duration-200 group-hover:text-foreground sm:text-sm">
                      {t("create")}
                    </span>
                  </div>
                </div>
              </Button>
            </CreateCollectionModal>
          : <div
              key={i}
              className={cn(
                previewCardWidth,
                "relative pt-2.5 transition-none pointer-events-none sm:pt-3",
                i === 0 || i === EMPTY_STATE_COLLECTION_PREVIEWS.length - 1 ?
                  "hidden lg:block"
                : "",
                item.rotate,
                item.opacity,
                item.translateY,
              )}
            >
              <div
                className="absolute top-0 left-2.5 h-2.5 w-10 rounded-t-md border-t border-l border-r bg-surface sm:left-4 sm:h-3 sm:w-16"
                style={{ borderColor: `${item.color}80` }}
              />

              <div
                className="overflow-hidden rounded-b-xl rounded-tr-xl border"
                style={{ borderColor: `${item.color}60` }}
              >
                <div
                  className="relative h-24 sm:h-28 lg:h-34"
                  style={{
                    background: `linear-gradient(to top, color-mix(in srgb, ${item.color} 25%, #0f0f11) 0%, color-mix(in srgb, ${item.color} 10%, #0f0f11) 100%)`,
                  }}
                >
                  <div className="absolute top-1.5 left-1.5 flex size-5 items-center justify-center rounded-md bg-black/50 ring-1 ring-white/10 sm:top-2 sm:left-2 sm:size-6">
                    <item.icon
                      className="size-3 sm:size-3.5"
                      style={{ color: item.color }}
                      stroke={1.5}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-1.5 bg-surface-subtle px-2 py-2 sm:gap-2 sm:px-3 sm:py-2.5">
                  <p className="min-w-0 truncate text-xs font-medium text-foreground sm:text-sm">
                    {t(item.labelKey)}
                  </p>
                  <span className="shrink-0 text-[10px] text-muted sm:text-xs">{item.count}</span>
                </div>
              </div>
            </div>,
        )}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-24 bg-linear-to-t from-surface via-surface/70 to-transparent sm:h-32 lg:h-40" />
    </div>
  );
};
