"use client";

import { draftToBadgeProps, useCreationFlagStore } from "@/features/creation-flag";
import { FlagBadge, useFitScale } from "@/entities/flag-badge";
import { FolderOpen } from "lucide-react";
import { DotGrid } from "@/shared/ui";
import { useShallow } from "zustand/shallow";
import { memo } from "react";
import { useTranslations } from "next-intl";
import { PreviewFit } from "./PreviewFit";

export const FlagPreview = memo(() => {
  const t = useTranslations("flags");

  const { flag } = useCreationFlagStore(
    useShallow((state) => ({
      flag: state.flag,
    })),
  );

  const { scale } = flag;
  const flagItem = draftToBadgeProps(flag, t("newFlag"));

  const chipFit = useFitScale();
  const badgeFit = useFitScale();

  return (
    <section className="flex min-w-0 w-full flex-1 flex-col gap-3 rounded-xl border border-border/60 bg-surface-subtle p-4">
      <span className="text-base font-semibold text-foreground tracking-wide">
        {t("preview.title")}
      </span>

      <div className="relative flex h-full w-full min-w-0 flex-col items-center justify-center gap-4 overflow-x-clip rounded-lg border border-border/30 bg-obsidian/60 px-4 py-4">
        <DotGrid />

        <div className="flex items-center gap-1.5">
          <FolderOpen className="size-3.5 shrink-0" />

          <span className="text-sm font-medium text-zinc-muted">{t("preview.scale")}</span>

          <span className="text-foreground font-medium">
            {scale.name || t("preview.notSelected")}
          </span>
        </div>

        <div ref={chipFit.containerRef} className="flex w-full min-w-0 justify-center">
          <PreviewFit fit={chipFit}>
            <span className="inline-flex [zoom:1.5]">
              <FlagBadge flagItem={flagItem} />
            </span>
          </PreviewFit>
        </div>

        <div
          ref={badgeFit.containerRef}
          className="flex w-full min-w-0 items-center justify-center gap-3"
        >
          <span ref={badgeFit.reservedRef} className="shrink-0 text-sm text-zinc-muted">
            {t("preview.badgeStyle")}
          </span>

          <PreviewFit fit={badgeFit}>
            <FlagBadge flagItem={flagItem} />
          </PreviewFit>
        </div>
      </div>
    </section>
  );
});
