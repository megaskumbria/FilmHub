"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import {
  Button,
  CardShirt,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  FilmPerforation,
} from "@/shared/ui";

interface Props {
  children: ReactNode;
  selectedCount: number;
  isDeleting?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
}

export function RemoveCollectionMediaModal({
  children,
  selectedCount,
  isDeleting,
  open,
  onOpenChange,
  onConfirm,
}: Props) {
  const t = useTranslations("collections.editBar");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        className="w-[min(22.5rem,calc(100%-2rem))] gap-0 overflow-hidden rounded-2xl border-border bg-surface p-0 shadow-2xl sm:max-w-90"
      >
        <FilmPerforation className="bg-background" />

        <header className="flex flex-col items-center px-6 pt-7 pb-5 text-center">
          <div className="relative mb-5 h-32 w-28">
            <CardShirt className="absolute top-3 left-0 w-16 -rotate-12 opacity-55" />
            <CardShirt className="absolute top-3 right-0 w-16 rotate-12 opacity-55" />
            <CardShirt className="absolute inset-x-0 top-0 mx-auto w-20 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)]" />

            <span className="absolute right-0 bottom-0 flex size-7 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground shadow-md">
              {selectedCount}
            </span>
          </div>

          <DialogTitle className="text-lg font-semibold tracking-tight text-foreground">
            {t("removeTitle")}
          </DialogTitle>

          <DialogDescription className="mt-3 max-w-64 text-sm leading-relaxed text-zinc-muted">
            {t("removeBody")}
          </DialogDescription>
        </header>

        <FilmPerforation className="bg-background" />

        <footer className="flex items-center justify-end gap-2 bg-background/40 px-5 py-4">
          <DialogClose asChild>
            <Button type="button" variant="modalCancel" size="default" disabled={isDeleting}>
              <span>{t("cancel")}</span>
            </Button>
          </DialogClose>

          <Button
            type="button"
            variant="modalDanger"
            size="default"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            <span>{isDeleting ? t("removing") : t("remove")}</span>
          </Button>
        </footer>
      </DialogContent>
    </Dialog>
  );
}
