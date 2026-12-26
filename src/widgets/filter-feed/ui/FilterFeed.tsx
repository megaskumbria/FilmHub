"use client";

import { useTranslations } from "next-intl";
import { FilterPopoverShell } from "@/shared/ui";
import {
  FeedGenreSelect,
  MediaCountSelect,
  FeedSortSelect,
  useCollectionsFeedStore,
} from "@/features/feed-filter";

export const FilterFeed = () => {
  const t = useTranslations("home");
  const { resetFilter, genreId, sort, quantity } = useCollectionsFeedStore();
  const activeCount = [genreId, sort, quantity].filter(Boolean).length;

  return (
    <FilterPopoverShell
      title={t("filterTitle")}
      triggerLabel={t("filters")}
      triggerLabelClassName="hidden text-sm font-medium xxs:inline"
      resetLabel={t("reset")}
      activeCount={activeCount}
      onReset={resetFilter}
    >
      <FeedGenreSelect />
      <MediaCountSelect />
      <FeedSortSelect />
    </FilterPopoverShell>
  );
};
