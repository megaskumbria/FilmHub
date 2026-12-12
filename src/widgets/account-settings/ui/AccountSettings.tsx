"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound } from "lucide-react";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { ChangeEmailForm, ChangePasswordForm, DeleteAccount, PrivacySettings } from "@/features";
import { SettingsSection } from "./SettingsSection";

interface Props {
  showHeader?: boolean;
  isModal?: boolean;
}

export const AccountSettings = ({ showHeader = true, isModal = false }: Props) => {
  const t = useTranslations("settings");
  const [isEditingPassword, setIsEditingPassword] = useState(false);

  return (
    <div
      className={cn(
        isModal ? "h-full overflow-y-auto scrollbar-none" : "h-auto overflow-visible pb-10",
      )}
    >
      <div className="mx-auto flex w-full max-w-170 flex-col gap-9 px-4 py-6 sm:px-8 sm:py-8">
        {showHeader && (
          <header>
            <h2 className="font-unbounded text-2xl font-semibold tracking-tight text-foreground">
              {t("tabs.account")}
            </h2>

            <p className="mt-2 text-sm text-zinc-muted">{t("accountSubtitle")}</p>
          </header>
        )}

        <SettingsSection title={t("security.title")} description={t("security.description")}>
          <div className="flex flex-col gap-3 px-4 py-4 sm:px-5">
            <div className="min-w-0 sm:max-w-xs">
              <div className="text-sm font-medium text-foreground">{t("security.email")}</div>

              <p className="mt-0.5 text-[13px] leading-snug text-zinc-muted">
                {t("security.emailHint")}
              </p>
            </div>

            <ChangeEmailForm />
          </div>

          <div className="px-4 py-4 sm:px-5">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{t("security.password")}</p>
                <p className="mt-0.5 text-[13px] leading-snug text-zinc-muted">
                  {t("security.passwordHint")}
                </p>
              </div>

              {!isEditingPassword && (
                <Button
                  variant="subtle"
                  size="sm"
                  onClick={() => setIsEditingPassword(true)}
                  aria-expanded={isEditingPassword}
                  className="h-9 shrink-0 gap-2 rounded-lg px-4 text-sm"
                >
                  <KeyRound className="size-3.5" />
                  {t("security.change")}
                </Button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {isEditingPassword && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.32, 0.72, 0, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-5">
                    <ChangePasswordForm
                      onDone={() => setIsEditingPassword(false)}
                      onCancel={() => setIsEditingPassword(false)}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SettingsSection>

        <SettingsSection title={t("privacy.title")} description={t("privacy.description")}>
          <PrivacySettings />
        </SettingsSection>

        <SettingsSection title={t("dangerZone")} tone="danger">
          <DeleteAccount />
        </SettingsSection>
      </div>
    </div>
  );
};
