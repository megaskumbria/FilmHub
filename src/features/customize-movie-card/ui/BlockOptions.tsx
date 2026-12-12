"use client";

import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { useMovieCardLayout } from "@/shared/stores/movie-card-layout";
import { type ZoneBlock } from "@/widgets/movie-card-settings/lib/types";
import { findPlacement } from "../model/lib/find-placement";

interface Props {
  block: ZoneBlock;
}

export const BlockOptions = ({ block }: Props) => {
  const t = useTranslations("settings.card");

  const { layout, blockOptions, setBlockOption } = useMovieCardLayout();

  const placement = findPlacement(layout, block.id);

  const zonePlacement = placement === "hidden" ? null : placement;
  const zoneOptions = zonePlacement ? blockOptions?.[zonePlacement]?.[block.id] : null;

  return (
    <AnimatePresence initial={false}>
      {zonePlacement && block.subOptions && (
        <motion.div
          key="sub"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{
            height: { duration: 0.22, ease: [0.32, 0.72, 0, 1] },
            opacity: { duration: 0.12, ease: "easeOut" },
          }}
          className="overflow-hidden"
        >
          <div className="flex flex-wrap items-center gap-2 py-3.5 pr-4 pl-13.5">
            {block.subOptions.map((opt) => {
              const isOn = zoneOptions?.[opt.storeKey] ?? true;

              return (
                <Button
                  key={opt.id}
                  type="button"
                  variant="chip"
                  aria-pressed={isOn}
                  onClick={() => setBlockOption(zonePlacement, block.id, opt.storeKey, !isOn)}
                  className="px-3"
                >
                  <span
                    className={cn(
                      "flex size-3.5 items-center justify-center rounded-full transition-colors",
                      isOn ? "bg-foreground text-background" : "border border-white/25",
                    )}
                  >
                    {isOn && <Check className="size-2.5" strokeWidth={3} />}
                  </span>
                  {t(opt.id)}
                </Button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
