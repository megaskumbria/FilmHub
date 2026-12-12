"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Button, DialogHeader, DialogTitle } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { AccountIdentity } from "@/widgets/account-settings";
import { type MenuKey } from "../lib/types";
import { MENU_ITEMS } from "../model/menu-items";

interface Props {
  activeMenu: MenuKey;
  setActiveMenu: (menu: MenuKey) => void;
}

export const SidebarSettingsModal = ({ activeMenu, setActiveMenu }: Props) => {
  const t = useTranslations("settings");

  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-border bg-surface-subtle">
      <DialogHeader className="px-6 pt-7 pb-6">
        <DialogTitle className="font-unbounded text-xl font-semibold tracking-tight text-foreground">
          {t("title")}
        </DialogTitle>
      </DialogHeader>

      <nav className="flex flex-col gap-1 px-3">
        {MENU_ITEMS.map(({ key, icon }) => {
          const isActive = activeMenu === key;

          return (
            <Button
              key={key}
              variant="transparent"
              onClick={() => setActiveMenu(key)}
              className="group/nav relative flex w-full items-center justify-start gap-3 rounded-xl px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              {isActive && (
                <motion.span
                  layoutId="settingsModalNav"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl border border-white/8 bg-white/5"
                >
                  <span className="absolute top-1/2 -left-3 h-6 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
                </motion.span>
              )}

              <span
                className={cn(
                  "relative flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                  isActive ?
                    "border-accent/30 bg-accent/15 text-accent"
                  : "border-white/6 text-zinc-muted group-hover/nav:text-foreground",
                )}
              >
                {icon}
              </span>

              <span className="relative min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate text-sm font-medium transition-colors",
                    isActive ? "text-foreground" : (
                      "text-zinc-muted group-hover/nav:text-foreground"
                    ),
                  )}
                >
                  {t(`tabs.${key}`)}
                </span>

                <span className="block truncate text-xs text-zinc-muted/70">{t(`nav.${key}`)}</span>
              </span>
            </Button>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/6 px-4 py-4">
        <AccountIdentity />
      </div>
    </aside>
  );
};
