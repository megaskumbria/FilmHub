import { useTranslations } from "next-intl";
import { Trash2 } from "lucide-react";
import { Button } from "@/shared/ui";
import { DeleteAccountModal } from "./DeleteAccountModal";

/** Danger-zone row; meant to sit inside a settings card. */
export const DeleteAccount = () => {
  const t = useTranslations("settings.deleteAccount");

  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{t("title")}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-zinc-muted">{t("hint")}</p>
      </div>

      <DeleteAccountModal>
        <Button
          size="sm"
          className="h-9 shrink-0 gap-2 self-start rounded-lg border border-destructive/40 px-4 text-sm text-destructive transition-colors hover:border-destructive/70 hover:bg-destructive/10 sm:self-auto"
        >
          <Trash2 className="size-3.5" />
          <span>{t("delete")}</span>
        </Button>
      </DeleteAccountModal>
    </div>
  );
};
