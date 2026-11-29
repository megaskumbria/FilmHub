import { useLayoutEffect, type KeyboardEvent, type MouseEvent, type RefObject } from "react";

export const useLinkMiddleClickAutoscroll = (linkRef: RefObject<HTMLAnchorElement | null>) => {
  useLayoutEffect(() => {
    linkRef.current?.removeAttribute("href");
  });
};

export const openModifiedClickInNewTab = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
  if (event.button !== 0 || !href) return;
  if (!event.metaKey && !event.ctrlKey && !event.shiftKey) return;

  event.preventDefault();
  window.open(href, "_blank", "noopener,noreferrer");
};

export const activateLinkOnEnter = (event: KeyboardEvent<HTMLAnchorElement>) => {
  if (event.key !== "Enter") return;

  event.preventDefault();
  event.currentTarget.click();
};
