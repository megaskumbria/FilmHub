"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Button, Dialog, DialogClose, DialogTrigger, DialogContent } from "@/shared/ui";
import { X } from "lucide-react";
import { SidebarSettingsModal } from "./SidebarSettingsModal";
import { MenuKey } from "../lib/types";
import { CardSettings, AccountSettings } from "@/widgets";
import { useIsDesktop } from "@/shared/hooks";

interface Props {
  children: ReactNode;
  defaultMenu?: MenuKey;
}

export const SettingsModal = ({ children, defaultMenu = "movie-card" }: Props) => {
  const [activeMenu, setActiveMenu] = useState<MenuKey>(defaultMenu);
  const isDesktop = useIsDesktop();
  const locale = useLocale();
  const t = useTranslations("common");

  if (!isDesktop) return <Link href={`/${locale}/settings`}>{children}</Link>;

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent
        className="flex h-[min(44rem,calc(100dvh-2rem))] w-full max-w-[min(64rem,calc(100vw-2rem))] flex-col gap-0 overflow-hidden rounded-2xl border-border bg-background p-0 shadow-2xl shadow-black/60 sm:max-w-[min(64rem,calc(100vw-2rem))]"
        showCloseButton={false}
        aria-describedby={undefined}
      >
        <div className="flex h-full min-h-0 w-full overflow-hidden">
          <SidebarSettingsModal activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

          <main className="h-full min-h-0 min-w-0 flex-1 overflow-hidden">
            {activeMenu === "account" && <AccountSettings isModal />}
            {activeMenu === "movie-card" && <CardSettings />}
          </main>
        </div>

        <DialogClose asChild>
          <Button
            type="button"
            variant="close"
            aria-label={t("close")}
            className="absolute top-4 right-4"
          >
            <X />
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};
