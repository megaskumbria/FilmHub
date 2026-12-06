"use client";

import { useState } from "react";
import { IconLogout } from "@tabler/icons-react";
import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui";
import { useLogout } from "../lib/useLogout";

export const LogoutButton = () => {
  const t = useTranslations("header.menu");
  const handleLogout = useLogout();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const confirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      await handleLogout();
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size="sm"
          className="flex items-center group px-1 h-10 w-full justify-start gap-3 rounded-xl text-destructive transition-colors hover:bg-destructive/10"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-destructive/15 text-destructive/80 transition-colors">
            <LogOut size={16} strokeWidth={2} />
          </span>
          <span className="flex-1 text-left">{t("logout")}</span>
        </Button>
      </DialogTrigger>

      <DialogContent
        showCloseButton={false}
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        className="sm:max-w-95 gap-0 overflow-hidden rounded-2xl border-border bg-background p-0 shadow-2xl"
      >
        <div className="relative flex items-end px-6 pt-10 pb-6 bg-red-500/[0.07] border-b border-red-500/15 overflow-hidden">
          <IconLogout
            className="absolute -right-3 -bottom-4 size-28 text-red-500/10 -rotate-12"
            strokeWidth={1.5}
          />

          <div className="relative flex items-center gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/15 border border-red-500/20">
              <IconLogout className="size-5 text-red-400" stroke={1.75} />
            </div>

            <DialogTitle className="text-base font-semibold text-foreground leading-tight">
              {t("logoutConfirm.title")}
            </DialogTitle>
          </div>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-zinc-muted leading-relaxed">{t("logoutConfirm.body")}</p>
        </div>

        <div className="flex items-center justify-end gap-2 px-6 pb-5">
          <DialogClose asChild>
            <Button
              variant="outline"
              disabled={isLoggingOut}
              className="h-9 px-4 rounded-xl text-sm font-medium border-border text-foreground transition-colors hover:bg-white/5"
            >
              <span>{t("logoutConfirm.cancel")}</span>
            </Button>
          </DialogClose>

          <Button
            onClick={() => void confirmLogout()}
            disabled={isLoggingOut}
            className="h-9 px-4 rounded-xl text-sm font-semibold bg-red-500 text-white border-0 min-w-20 transition-colors hover:bg-red-600"
          >
            <span>{isLoggingOut ? t("logoutConfirm.pending") : t("logoutConfirm.confirm")}</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
