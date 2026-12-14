import type { WheelEvent } from "react";

export function stopWheelBubblingInScrollableList(e: WheelEvent<HTMLUListElement>) {
  const el = e.currentTarget;
  const maxScroll = el.scrollHeight - el.clientHeight;
  if (maxScroll <= 0) return;

  const { deltaY } = e;
  const scrollingUp = deltaY < 0 && el.scrollTop > 0;
  const scrollingDown = deltaY > 0 && el.scrollTop < maxScroll;
  if (scrollingUp || scrollingDown) e.stopPropagation();
}
