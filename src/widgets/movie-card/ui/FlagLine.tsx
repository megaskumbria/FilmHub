"use client";

import { useRef } from "react";
import { Button } from "@/shared/ui";
import { FlagBadge } from "@/entities";
import { type FlagData } from "@/shared/hooks";
import { FlagOverflowMenu, FlagScaleHoverCard } from "@/features/show-flag-scale";
import { useOneLineCount } from "../lib/useOneLineCount";
import { FlagWithScale } from "./FlagWithScale";

interface Props {
  flagsData: FlagData[];
  showScales?: boolean;
  showLevelDots?: boolean;
}

export const FlagLine = ({ flagsData, showScales = true, showLevelDots = true }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLButtonElement>(null);

  const entries = flagsData.flatMap(({ id: scaleId, flags, scaleName, flagsCount }) =>
    flags.map((flag) => ({
      scaleId,
      scaleName,
      flagsCount,
      flag,
    })),
  );

  const signature = entries
    .map(
      ({ flag, flagsCount, scaleName }) =>
        `${flag.id}:${flag.flagName}:${scaleName}:${flag.position}:${flagsCount}:${showScales}:${showLevelDots}`,
    )
    .join("|");

  const { count, shrink } = useOneLineCount({
    containerRef,
    measureRef,
    chipRef,
    itemCount: entries.length,
    signature,
  });

  const visible = entries.slice(0, count);
  const hiddenCount = entries.length - visible.length;
  const shrinkFirst = shrink && visible.length === 1;

  if (entries.length === 0) return null;

  return (
    <div ref={containerRef} className="relative w-full min-w-0">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={measureRef} className="invisible flex w-max items-stretch gap-1.5">
          {entries.map(({ flag, flagsCount, scaleName }) => (
            <span key={flag.id} data-flag-measure className="inline-flex shrink-0">
              <FlagWithScale scaleName={scaleName} showScale={showScales}>
                <FlagBadge
                  flagItem={flag}
                  level={flag.position + 1}
                  total={flagsCount}
                  showLevelDots={showLevelDots}
                />
              </FlagWithScale>
            </span>
          ))}

          <Button
            ref={chipRef}
            type="button"
            tabIndex={-1}
            variant="glass"
            size="none"
            className="h-auto max-w-full shrink-0 self-stretch gap-0 rounded-sm px-2 py-1 text-xs leading-none font-semibold whitespace-nowrap tabular-nums"
          />
        </div>
      </div>

      <div className="flex w-full min-w-0 items-stretch gap-1.5 overflow-hidden">
        {visible.map(({ flag, scaleId, scaleName, flagsCount }, index) => (
          <span
            key={flag.id}
            className={
              shrinkFirst && index === 0 ?
                "flex w-0 min-w-0 flex-1"
              : "inline-flex max-w-full min-w-0 shrink-0"
            }
          >
            <FlagWithScale scaleName={scaleName} showScale={showScales}>
              <FlagScaleHoverCard scaleId={scaleId} scaleName={scaleName} currentFlagId={flag.id}>
                <FlagBadge
                  flagItem={flag}
                  level={flag.position + 1}
                  total={flagsCount}
                  showLevelDots={showLevelDots}
                />
              </FlagScaleHoverCard>
            </FlagWithScale>
          </span>
        ))}

        {hiddenCount > 0 && (
          <div className="flex shrink-0 flex-col gap-1 self-stretch">
            {showScales && (
              <span
                aria-hidden
                className="invisible text-[10px] font-extrabold tracking-widest uppercase"
              >
                &nbsp;
              </span>
            )}

            <div className="flex min-h-0 flex-1">
              <FlagOverflowMenu flagsData={flagsData} hiddenCount={hiddenCount} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
