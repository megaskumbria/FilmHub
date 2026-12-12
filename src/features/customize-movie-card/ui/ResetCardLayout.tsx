"use client";

import { useTranslations } from "next-intl";
import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/shared/ui";
import { defaultLayout, useMovieCardLayout } from "@/shared/stores/movie-card-layout";

export const ResetCardLayout = () => {
  const t = useTranslations("settings.card");
  const setLayout = useMovieCardLayout((state) => state.setLayout);

  const handleReset = () => {
    setLayout(defaultLayout);
    toast.success(t("resetToast"), { position: "bottom-left" });
  };

  return (
    <Button
      variant="subtle"
      size="sm"
      onClick={handleReset}
      className="group/reset shrink-0 rounded-full px-3.5 text-xs font-medium"
    >
      <RotateCcw className="size-3.5 transition-[rotate] duration-500 group-hover/reset:-rotate-180" />
      {t("resetHint")}
    </Button>
  );
};
