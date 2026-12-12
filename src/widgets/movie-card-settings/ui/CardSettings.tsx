"use client";

import { useTranslations } from "next-intl";
import { Eye } from "lucide-react";
import { Button, Drawer, DrawerContent, DrawerTitle, DrawerTrigger } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { ZonesPanel } from "./ZonesPanel";
import { CardPreview } from "./CardPreview";

interface Props {
  variant?: "modal" | "page";
}

export const CardSettings = ({ variant = "modal" }: Props) => {
  const t = useTranslations("settings.card");
  const isModal = variant === "modal";

  return (
    <div
      className={cn(
        "grid min-h-0",
        isModal ?
          "h-full grid-cols-[minmax(0,1fr)_minmax(19rem,21rem)]"
        : "md:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)]",
      )}
    >
      <ZonesPanel isModal={isModal} />

      {isModal ?
        <CardPreview isModal />
      : <div className="hidden bg-obsidian md:block">
          <CardPreview className="sticky top-33 max-h-[calc(100dvh-8.25rem)] bg-transparent" />
        </div>
      }

      {!isModal && (
        <Drawer>
          <DrawerTrigger asChild>
            <Button
              variant="accent"
              className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-20 h-11 -translate-x-1/2 gap-2 rounded-full px-5 text-sm font-semibold text-white md:hidden"
            >
              <Eye className="size-4" />
              {t("openPreview")}
            </Button>
          </DrawerTrigger>

          <DrawerContent className="border-border bg-obsidian data-[vaul-drawer-direction=bottom]:max-h-[92dvh]">
            <DrawerTitle className="sr-only">{t("preview")}</DrawerTitle>

            <CardPreview
              showTitle={false}
              className="bg-transparent pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
            />
          </DrawerContent>
        </Drawer>
      )}
    </div>
  );
};
