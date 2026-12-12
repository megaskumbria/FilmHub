"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { IconX } from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Button, SheetClose, TabsList, TabsTrigger } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { TabValue, TABS } from "../model/followerSheetTabs";

interface Props {
  activeTab: TabValue;
  followersCount: number;
  followsCount: number;
}

export const FollowersSheetHeader = ({ activeTab, followersCount, followsCount }: Props) => {
  const t = useTranslations("collections.profile");
  const indicatorId = useId();

  const counts: Record<TabValue, number> = {
    followers: followersCount,
    following: followsCount,
  };

  return (
    <header className="relative shrink-0 overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute -top-24 -left-16 size-64 rounded-full bg-accent/12 blur-3xl" />

      <div className="relative flex items-center justify-between px-5 pt-4 sm:px-6 sm:pt-5">
        <span className="text-[11px] font-semibold tracking-[0.2em] text-zinc-muted uppercase">
          {t("people")}
        </span>

        <SheetClose asChild>
          <Button
            type="button"
            aria-label={t("close")}
            className="-mr-1.5 flex size-9 items-center justify-center rounded-full p-0 text-zinc-muted transition-colors hover:bg-white/6 hover:text-foreground"
          >
            <IconX className="size-4.5" stroke={1.75} />
          </Button>
        </SheetClose>
      </div>

      <TabsList
        variant="line"
        className="relative grid h-auto w-full grid-cols-2 gap-0 p-0 px-2 sm:px-3"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <TabsTrigger
              key={tab}
              value={tab}
              className="group/tab relative h-auto cursor-pointer flex-col items-start gap-1 rounded-lg border-0 px-3 pt-2 pb-4 text-left after:hidden focus-visible:ring-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            >
              <span
                className={cn(
                  "font-unbounded text-2xl leading-none font-semibold tabular-nums transition-colors sm:text-[28px]",
                  isActive ? "text-foreground" : (
                    "text-zinc-muted/45 group-hover/tab:text-zinc-muted"
                  ),
                )}
              >
                {counts[tab]}
              </span>

              <span
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive ? "text-zinc-light" : (
                    "text-zinc-muted/70 group-hover/tab:text-zinc-muted"
                  ),
                )}
              >
                {t(`tabs.${tab}`)}
              </span>

              {isActive && (
                <motion.span
                  layoutId={indicatorId}
                  aria-hidden
                  className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </TabsTrigger>
          );
        })}
      </TabsList>
    </header>
  );
};
