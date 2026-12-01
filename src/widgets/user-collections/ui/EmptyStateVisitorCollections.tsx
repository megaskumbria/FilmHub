"use client";

import { useTranslations } from "next-intl";
import { useQuery } from "@tanstack/react-query";
import { profileQueryOptions } from "@/shared/hooks";

interface Props {
  userId: string;
}

const MiniFolder = () => (
  <div className="flex flex-col shrink-0" aria-hidden>
    <div className="ml-1 h-1.5 w-4 rounded-t-xs border-t border-l border-r border-border/50 bg-background" />
    <div className="h-5 w-8 rounded-b-md rounded-tr-md border border-border/50 bg-background" />
  </div>
);

export const EmptyStateVisitorCollections = ({ userId }: Props) => {
  const t = useTranslations("collections.emptyState");
  const { data: profile } = useQuery(profileQueryOptions({ userId }));
  const nickname = profile?.nickname;

  return (
    <section className="flex h-64 w-full flex-col items-center justify-center gap-6 px-1 sm:h-80 sm:gap-8">
      <div className="relative flex w-full max-w-2xl items-center">
        <div className="pointer-events-none absolute top-0 bottom-0 left-0 z-10 w-8 bg-linear-to-r from-background to-transparent sm:w-16" />
        <div className="pointer-events-none absolute top-0 right-0 bottom-0 z-10 w-8 bg-linear-to-l from-background to-transparent sm:w-16" />

        <div className="flex h-14 w-full items-center overflow-hidden border-y border-border/50 bg-surface sm:h-16">
          <div className="hidden shrink-0 items-center gap-4 px-4 md:flex">
            {Array.from({ length: 3 }).map((_, i) => (
              <MiniFolder key={`left-${i}`} />
            ))}
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-3 px-3">
            <div className="h-px min-w-4 flex-1 bg-border/30" />

            <p className="text-[11px] tracking-[0.14em] text-muted/60 uppercase select-none sm:text-sm sm:tracking-widest">
              {t("noneYet")}
            </p>

            <div className="h-px min-w-4 flex-1 bg-border/30" />
          </div>

          <div className="hidden shrink-0 items-center gap-4 px-4 md:flex">
            {Array.from({ length: 3 }).map((_, i) => (
              <MiniFolder key={`right-${i}`} />
            ))}
          </div>
        </div>
      </div>

      <p className="max-w-md px-4 text-center text-sm text-muted">
        {nickname ? t("visitor", { name: nickname }) : t("visitorUnknown")}
      </p>
    </section>
  );
};
