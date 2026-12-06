"use client";

import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

interface LineFit {
  count: number;
  shrink: boolean;
}

interface Args {
  containerRef: RefObject<HTMLElement | null>;
  measureRef: RefObject<HTMLElement | null>;
  chipRef: RefObject<HTMLElement | null>;
  itemCount: number;
  signature: string;
}

export const useOneLineCount = ({
  containerRef,
  measureRef,
  chipRef,
  itemCount,
  signature,
}: Args): LineFit => {
  const [fit, setFit] = useState<LineFit>({ count: itemCount, shrink: false });

  useIsoLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    const chip = chipRef.current;
    if (!container || !measure || !chip) return;

    const measureFit = () => {
      const available = container.getBoundingClientRect().width;
      const flags = Array.from(measure.querySelectorAll<HTMLElement>("[data-flag-measure]"));
      const widths = flags.map((node) => node.getBoundingClientRect().width);

      if (available <= 0 || widths.length === 0 || widths.some((width) => width <= 0)) return;

      const styles = getComputedStyle(measure);
      const gapRaw = styles.columnGap === "normal" ? styles.gap : styles.columnGap;
      const gap = Number.parseFloat(gapRaw) || 0;

      const fits = (take: number) => {
        const hidden = widths.length - take;
        let total = 0;

        for (let index = 0; index < take; index++) {
          total += widths[index];
          if (index > 0) total += gap;
        }

        if (hidden > 0) {
          chip.textContent = `+${hidden}`;
          total += (take > 0 ? gap : 0) + chip.getBoundingClientRect().width;
        }

        return total <= available - 1;
      };

      let count = widths.length;
      let shrink = false;

      if (!fits(widths.length)) {
        count = widths.length - 1;
        while (count > 0 && !fits(count)) count -= 1;

        if (count === 0) {
          count = 1;
          shrink = true;
        }
      }

      setFit((prev) => (prev.count === count && prev.shrink === shrink ? prev : { count, shrink }));
    };

    measureFit();

    const observer = new ResizeObserver(measureFit);
    observer.observe(container);
    observer.observe(measure);
    document.fonts.addEventListener("loadingdone", measureFit);

    return () => {
      observer.disconnect();
      document.fonts.removeEventListener("loadingdone", measureFit);
    };
  }, [chipRef, containerRef, itemCount, measureRef, signature]);

  return fit;
};
