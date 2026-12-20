"use client";

import { useRef } from "react";
import { Search } from "lucide-react";
import { Input, SearchClearButton } from "@/shared/ui";
import { useFilterMedia } from "@/features";
import { useTranslations } from "next-intl";

export const MovieSearchPanel = () => {
  const t = useTranslations("catalog");

  const inputRef = useRef<HTMLInputElement>(null);
  const { searchQuery, setSearchQuery } = useFilterMedia();

  const handleClear = () => {
    setSearchQuery("");
    inputRef.current?.focus();
  };

  return (
    <search className="group/search relative w-full transition-[width] duration-500 ease-out lg:w-80 lg:focus-within:w-md">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-zinc-muted transition-colors pointer-events-none group-focus-within/search:text-accent" />

      <Input
        ref={inputRef}
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && e.currentTarget.blur()}
        placeholder={t("search")}
        variant="search"
      />

      <SearchClearButton show={!!searchQuery} onClear={handleClear} size={6} />
    </search>
  );
};
