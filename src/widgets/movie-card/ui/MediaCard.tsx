"use client";

import Image from "next/image";
import {
  Checkbox,
  Sheet,
  SheetContent,
  SheetTrigger,
  AddBookmarkButton,
  AddFlagButton,
  CardShirt,
} from "@/shared/ui";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState } from "react";
import type { BlockOptions, Layout } from "@/shared/stores/movie-card-layout";
import { type Media } from "@/shared/stores/movie-catalog";
import { renderBlocks } from "../lib/render-blocks";
import { PosterPlaceholder } from "./PosterPlaceholder";
import { AddMovieCollectionMenu, SetMediaFlags } from "@/features";
import { cn } from "@/shared/lib/utils";
import { useRequireAuth } from "@/features/auth";
import { getMediaTitles, getReleaseYears } from "@/shared/lib";
import {
  activateLinkOnEnter,
  openModifiedClickInNewTab,
  useLinkMiddleClickAutoscroll,
} from "@/shared/lib/useLinkMiddleClickAutoscroll";

export const POPOVER_MODE = {
  ADD_FLAG: "add-flag",
  ADD_COLLECTION: "add-collection",
  EDIT_COLLECTION: "edit-collection",
};

export type PopoverMode = (typeof POPOVER_MODE)[keyof typeof POPOVER_MODE];

interface Props {
  media: Media;
  layout: Layout;
  blockOptions: BlockOptions;

  shouldShowAddButton?: boolean;
  mode?: PopoverMode;
  cardWidth?: number;
  disableNavigation?: boolean;
  onCheckedChange?: (id: number, checked: boolean) => void;
  isChecked?: boolean;
  fillHeight?: boolean;
}

export const MediaCard = ({
  media,
  layout,
  blockOptions,
  shouldShowAddButton = true,
  mode,
  cardWidth = 290,
  disableNavigation = false,
  onCheckedChange,
  isChecked = false,
  fillHeight = false,
}: Props) => {
  const [isAddActionOpen, setIsAddActionOpen] = useState(false);
  const [hoverHeight, setHoverHeight] = useState(0);
  const [loadedPosterUrl, setLoadedPosterUrl] = useState<string | null>(null);
  const [failedPosterUrl, setFailedPosterUrl] = useState<string | null>(null);

  const hoverContentRef = useRef<HTMLDivElement | null>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  useLinkMiddleClickAutoscroll(linkRef);

  const locale = useLocale();
  const t = useTranslations("movie.card");

  const { posterUrl, id, mediaType, ratingImdb, voteAverage } = media;

  const { poster, body, hover } = layout;

  const posterFailed = Boolean(posterUrl) && failedPosterUrl === posterUrl;
  const showPoster = Boolean(posterUrl) && !posterFailed;
  const isPosterLoaded = showPoster && loadedPosterUrl === posterUrl;
  const isCardReady = !showPoster || isPosterLoaded;

  const withoutFlags = (keys: typeof poster) =>
    isCardReady ? keys : keys.filter((key) => key !== "flags");

  const { localized } = getMediaTitles(media);
  const titleToDisplay = localized?.trim() || t("untitled");
  const releaseYear = getReleaseYears(media);
  const yearOfRelease = releaseYear ? Number(releaseYear) : Number.NaN;

  const mediaForBlocks = {
    ...media,
    titleToDisplay,
    yearOfRelease,
    ratingImdb,
    voteAverage,
  };

  const hasHover = hover.length > 0;

  const isEditMode = mode === POPOVER_MODE.EDIT_COLLECTION;

  const shouldAccessBorder = isEditMode && isChecked;
  const shouldShowAddAction = shouldShowAddButton && Boolean(mode) && !isEditMode;
  const shouldShowFlagSheet = shouldShowAddAction && mode === POPOVER_MODE.ADD_FLAG;
  const shouldShowCollectionPopover = shouldShowAddAction && mode === POPOVER_MODE.ADD_COLLECTION;

  const hasRoute = disableNavigation || isEditMode;
  const mediaHref = hasRoute ? "" : `/${locale}/catalog/${id}?mediaType=${mediaType}`;

  const bodyBlocks = renderBlocks({
    keys: withoutFlags(body),
    media: mediaForBlocks,
    blockOptions,
    placement: "body",
  });

  const ensureAuth = useRequireAuth();

  const handleOpenChange = (open: boolean) => {
    if (open && !ensureAuth()) return;
    setIsAddActionOpen(open);
  };

  return (
    <article
      className={cn(
        "w-full border rounded-xl relative transition-all duration-200 flex flex-col",
        fillHeight && "h-full",
        shouldAccessBorder ? "border-accent/50 ring-2 ring-accent/30" : "border-border",
      )}
    >
      {isEditMode && (
        <Checkbox
          onCheckedChange={(checked) => onCheckedChange?.(id, checked === true)}
          checked={isChecked}
          className="absolute size-5 top-2 left-2 z-30 border-border bg-surface transition-all duration-200 cursor-pointer"
        />
      )}

      <Link
        ref={linkRef}
        className={cn(fillHeight && "flex-1 min-h-0")}
        href={mediaHref}
        role="link"
        tabIndex={0}
        onClick={(event) => openModifiedClickInNewTab(event, mediaHref)}
        onKeyDown={mediaHref ? activateLinkOnEnter : undefined}
      >
        <div
          className={cn(
            "group relative cursor-pointer overflow-hidden",
            bodyBlocks ? "rounded-t-xl" : "rounded-xl",
            fillHeight ? "h-full" : "aspect-2/3",
          )}
          onMouseEnter={() => {
            const contentHeight = hoverContentRef.current?.clientHeight || 0;
            setHoverHeight(contentHeight);
          }}
          onMouseLeave={() => setHoverHeight(0)}
        >
          {showPoster && !isPosterLoaded && (
            <CardShirt className="absolute inset-0 h-full rounded-none border-0" />
          )}

          {posterUrl && showPoster && (
            <Image
              src={posterUrl}
              alt={titleToDisplay}
              width={cardWidth}
              height={435}
              onLoad={(event) => {
                event.currentTarget
                  .decode()
                  .catch(() => {})
                  .finally(() => setLoadedPosterUrl(posterUrl));
              }}
              onError={() => setFailedPosterUrl(posterUrl)}
              className={cn(
                "relative h-full w-full object-cover transition-[scale,opacity] duration-300 ease-out group-hover:scale-110",
                isPosterLoaded ? "opacity-100" : "opacity-0",
              )}
            />
          )}

          {!showPoster && (
            <PosterPlaceholder
              title={titleToDisplay}
              year={yearOfRelease}
              showTitle={!poster.includes("title")}
              hideOnHover={hover.includes("title")}
            />
          )}

          <div className="absolute inset-0 flex flex-col gap-1.5 justify-end p-3 z-20">
            {renderBlocks({
              keys: withoutFlags(poster),
              media: mediaForBlocks,
              hoverHeight,
              hasHover,
              placement: "poster",
              blockOptions,
            })}
          </div>

          <div
            className={cn(
              "absolute inset-0 bg-linear-to-t to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100",
              showPoster ? "from-black/90 via-black/60" : "from-black/40 via-black/15",
            )}
          >
            <div
              ref={hoverContentRef}
              className="flex flex-col gap-1.5 absolute bottom-0 left-0 right-0 p-3 pt-0 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 z-20"
            >
              {renderBlocks({
                keys: withoutFlags(hover),
                media: mediaForBlocks,
                hoverHeight,
                hasHover,
                placement: "hover",
                blockOptions,
              })}
            </div>
          </div>
        </div>
      </Link>

      {shouldShowFlagSheet && (
        <Sheet open={isAddActionOpen} onOpenChange={handleOpenChange}>
          <SheetTrigger asChild>
            <AddFlagButton label={t("addFlag")} />
          </SheetTrigger>

          <SheetContent
            side="right"
            showCloseButton={false}
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              const content = event.currentTarget as HTMLElement | null;
              content?.querySelector<HTMLInputElement>("input")?.focus();
            }}
            className="w-[min(26rem,92vw)] gap-0 overflow-hidden border-l border-border/60 bg-surface p-0 shadow-popover sm:max-w-104"
          >
            <SetMediaFlags mediaId={id} isOpen={isAddActionOpen} />
          </SheetContent>
        </Sheet>
      )}

      {shouldShowCollectionPopover && (
        <AddMovieCollectionMenu
          open={isAddActionOpen}
          onOpenChange={handleOpenChange}
          mediaId={id}
          mediaType={mediaType === "tv" ? "tv" : "movie"}
        >
          <AddBookmarkButton />
        </AddMovieCollectionMenu>
      )}

      {isEditMode && (
        <div
          className="absolute inset-0 z-20 cursor-pointer rounded-xl"
          onClick={() => onCheckedChange?.(id, !isChecked)}
        />
      )}

      {bodyBlocks && <div className="flex flex-col gap-1.5 px-3 py-2">{bodyBlocks}</div>}
    </article>
  );
};
