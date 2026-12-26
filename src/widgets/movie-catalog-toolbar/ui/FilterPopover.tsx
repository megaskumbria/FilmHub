"use client";

import { YearSelect, SortSelect, CountrySelect, useFilterMedia } from "@/features";
import { FilterPopoverShell } from "@/shared/ui";
import { useTranslations } from "next-intl";

export const FilterPopover = () => {
  const t = useTranslations("catalog");
  const {
    selectedYear,
    setSelectedYear,
    selectedSort,
    setSelectedSort,
    selectedCountry,
    setSelectedCountry,
  } = useFilterMedia();

  const activeFiltersCount = [selectedYear, selectedSort, selectedCountry.iso31661].filter(
    Boolean,
  ).length;

  const handleReset = () => {
    setSelectedYear("");
    setSelectedSort("");
    setSelectedCountry({ iso31661: "", englishName: "", nativeName: "" });
  };

  return (
    <FilterPopoverShell
      title={t("filterTitle")}
      triggerLabel={t("filters")}
      triggerLabelClassName="hidden text-sm font-medium sm:inline"
      resetLabel={t("reset")}
      activeCount={activeFiltersCount}
      onReset={handleReset}
    >
      <YearSelect />
      <SortSelect />
      <CountrySelect />
    </FilterPopoverShell>
  );
};
