"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { type Collection } from "@/shared/hooks";
import { ICONS } from "@/widgets/create-folder-modal/model/icons";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui";

interface Props {
  children: ReactNode;
  collection: Collection;
  isDeleting?: boolean;
  onConfirm: () => void;
  onOpenChange?: (open: boolean) => void;
}

export function DeleteFolderModal({
  children,
  collection,
  isDeleting,
  onConfirm,
  onOpenChange,
}: Props) {
  const t = useTranslations("collections.delete");

  const { collectionName, iconName, colorHex, posters, moviesCount } = collection;
  const Icon = ICONS.find((icon) => icon.iconName === iconName)?.icon;

  const previewPosters = posters.slice(0, 3);

  const poses =
    previewPosters.length === 1 ? [{ x: 0, rot: 0 }]
    : previewPosters.length === 2 ?
      [
        { x: -28, rot: -8 },
        { x: 28, rot: 8 },
      ]
    : [
        { x: -42, rot: -10 },
        { x: 0, rot: 0 },
        { x: 42, rot: 10 },
      ];

  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent
        showCloseButton={false}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        className="w-[min(26rem,calc(100%-2rem))] gap-0 overflow-hidden rounded-2xl border-border bg-surface p-0 shadow-2xl sm:max-w-104"
      >
        <header className="flex flex-col items-center px-6 pt-7 pb-5 text-center">
          <div className="relative mb-4 w-full max-w-72">
            <div
              className="absolute top-1 left-6 h-3.5 w-20 rounded-t-md border border-b-0 bg-surface-elevated"
              style={{ borderColor: `${colorHex}99` }}
            />
            <div
              className="relative mt-4 overflow-hidden rounded-b-xl rounded-tr-xl border bg-surface-elevated shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85)]"
              style={{
                borderColor: `${colorHex}99`,
                boxShadow: `0 8px 24px ${colorHex}40`,
              }}
            >
              <div className="relative h-36 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: `linear-gradient(to top, color-mix(in srgb, ${colorHex} 30%, black) 0%, color-mix(in srgb, ${colorHex} 15%, black) 100%)`,
                  }}
                />

                {previewPosters.map((src, i) => {
                  const { x, rot } = poses[i];

                  return (
                    <div
                      key={src}
                      className="absolute top-5 left-1/2 h-28 w-20 overflow-hidden rounded-md shadow-xl ring-1 ring-white/10"
                      style={{
                        zIndex: i === 1 ? 20 : 10,
                        transform: `translateX(calc(-50% + ${x}px)) rotate(${rot}deg)`,
                      }}
                    >
                      <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                  );
                })}

                <div className="absolute top-2.5 left-2.5 z-30 flex size-7 items-center justify-center rounded-lg bg-black/40 ring-1 ring-white/10">
                  {Icon && <Icon className="size-4" style={{ color: colorHex }} />}
                </div>
              </div>

              <div className="flex min-w-0 items-center justify-between gap-3 bg-surface px-3.5 py-2.5 text-left">
                <span
                  title={collectionName}
                  className="min-w-0 flex-1 truncate text-left text-sm font-semibold text-foreground"
                >
                  {collectionName}
                </span>
                <span className="shrink-0 text-sm text-zinc-muted tabular-nums">{moviesCount}</span>
              </div>
            </div>
          </div>

          <DialogTitle className="mt-2 text-lg font-semibold tracking-tight text-foreground">
            {t("title")}
          </DialogTitle>

          <DialogDescription className="mt-3 max-w-72 text-sm leading-relaxed text-zinc-muted">
            {t("body")}
          </DialogDescription>
        </header>

        <footer className="flex items-center justify-end gap-2 border-t border-border bg-background/40 px-5 py-4">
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
            <span>{isDeleting ? t("deleting") : t("delete")}</span>
          </Button>
        </footer>
      </DialogContent>
    </Dialog>
  );
}
