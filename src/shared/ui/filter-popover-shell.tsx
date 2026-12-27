"use client";

import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { IconAdjustmentsHorizontal } from "@tabler/icons-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "./button";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

interface Props {
  title: string;
  triggerLabel: string;
  triggerLabelClassName: string;
  resetLabel: string;
  activeCount: number;
  onReset: () => void;
  children: ReactNode;
}

export const FilterPopoverShell = ({
  title,
  triggerLabel,
  triggerLabelClassName,
  resetLabel,
  activeCount,
  onReset,
  children,
}: Props) => {
  const hasActiveFilters = activeCount > 0;

  return (
    <Popover>
      <PopoverTrigger asChild className="group">
        <Button className="relative shrink-0 h-11 gap-x-2 rounded-full border border-border/40 bg-graphite px-4 hover:border-accent/40 hover:bg-surface data-[state=open]:border-accent/50 data-[state=open]:bg-surface transition-colors duration-300">
          <IconAdjustmentsHorizontal className="size-4.5 text-zinc-muted group-hover:text-accent group-data-[state=open]:text-accent transition-colors" />

          <span className={triggerLabelClassName}>{triggerLabel}</span>

          <AnimatePresence>
            {hasActiveFilters && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="flex size-5 items-center justify-center rounded-full bg-accent"
              >
                <span className="text-sm font-semibold leading-none text-accent-foreground">
                  {activeCount}
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-80 overflow-hidden rounded-2xl border border-border/50 bg-graphite p-0 shadow-2xl"
      >
        <div className="px-4 pt-4">
          <h3 className="font-geologica text-base font-semibold tracking-tight text-foreground">
            {title}
          </h3>
        </div>

        <div className="flex flex-col gap-4 px-4 py-4">{children}</div>

        <AnimatePresence initial={false}>
          {hasActiveFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="border-t border-border/50 px-4 pt-3 pb-4">
                <Button
                  type="button"
                  onClick={onReset}
                  variant="accent"
                  className="h-10 w-full gap-2 rounded-lg active:scale-[0.98]"
                >
                  <RotateCcw className="size-4" />
                  {resetLabel}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </PopoverContent>
    </Popover>
  );
};
