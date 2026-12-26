"use client";

import { Tabs, TabsList, TabsTrigger } from "@/shared/ui";
import { MediaCategory, useMediaCatalog } from "@/shared/stores/movie-catalog";
import { useTranslations } from "next-intl";

const TABS = ["all", "movie", "tv"] as const;

export const CategoryTabs = () => {
  const t = useTranslations("catalog");

  const { category, setCategory } = useMediaCatalog();

  return (
    <Tabs
      value={category}
      onValueChange={(value) => {
        setCategory(value as MediaCategory);
      }}
    >
      <TabsList className="h-auto gap-x-5 gap-y-2 flex-wrap justify-start rounded-none bg-transparent p-0 sm:gap-x-8">
        {TABS.map((value) => (
          <TabsTrigger
            key={value}
            value={value}
            className="cursor-pointer h-auto flex-none rounded-none border-0 px-0 pt-0 font-geologica text-xl font-semibold tracking-tight transition-colors duration-300 sm:text-3xl data-[state=active]:text-foreground data-[state=inactive]:text-zinc-muted/50 hover:text-zinc-light focus-visible:ring-0 focus-visible:outline-none focus-visible:text-foreground"
          >
            {t(value)}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};
