"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/ui";
import { AccountSettings, CardSettings, SettingsTabs } from "@/widgets";
import { AccountIdentity } from "@/widgets/account-settings";
import { SETTINGS_TABS, type SettingsTab } from "@/widgets/settings-tabs";

export default function SettingsPage() {
  const t = useTranslations("settings");
  const [activeTab, setActiveTab] = useState<SettingsTab>(SETTINGS_TABS[0].tabKey);

  const router = useRouter();

  return (
    <div className="flex min-h-dvh flex-col bg-background pt-16">
      <header className="sticky top-16 z-10 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              onClick={() => router.back()}
              size="icon-sm"
              aria-label={t("back")}
              className="shrink-0 rounded-lg border border-border text-zinc-muted transition-colors hover:border-zinc-muted hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
            </Button>

            <h1 className="truncate font-unbounded text-lg font-semibold tracking-tight text-foreground">
              {t("title")}
            </h1>
          </div>

          <SettingsTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1">
        {activeTab === "account" && (
          <>
            <div className="mx-auto w-full max-w-170 px-4 pt-6 sm:px-8">
              <AccountIdentity className="rounded-2xl border border-white/8 bg-surface/50 p-4" />
            </div>

            <AccountSettings showHeader={false} />
          </>
        )}

        {activeTab === "movie-card" && (
          <div className="pb-24 md:border-x md:border-border md:pb-0">
            <CardSettings variant="page" />
          </div>
        )}
      </main>
    </div>
  );
}
