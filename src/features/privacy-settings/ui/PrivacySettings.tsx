"use client";

import { useTranslations } from "next-intl";
import { Switch } from "@/shared/ui";

const PRIVACY_OPTIONS = [
  { id: "private-profile", title: "privateProfile", hint: "privateProfileHint" },
  { id: "public-stats", title: "publicStats", hint: "publicStatsHint" },
] as const;

/** Privacy rows; meant to sit inside a settings card that draws the dividers. */
export const PrivacySettings = () => {
  const t = useTranslations("settings.privacy");

  return (
    <>
      {PRIVACY_OPTIONS.map(({ id, title, hint }) => (
        <label
          key={id}
          htmlFor={id}
          className="flex cursor-not-allowed items-center justify-between gap-4 px-4 py-4 sm:px-5"
        >
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-foreground/70">{t(title)}</span>
              <span className="rounded-full border border-gold/25 bg-gold/10 px-2 py-px text-[11px] font-semibold tracking-wide text-gold/90 uppercase">
                {t("soon")}
              </span>
            </span>

            <span className="mt-0.5 block text-[13px] leading-snug text-zinc-muted">{t(hint)}</span>
          </span>

          <Switch id={id} checked={false} disabled className="shrink-0" />
        </label>
      ))}
    </>
  );
};
