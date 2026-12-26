import { InfiniteData } from "@tanstack/react-query";
import { MediaPage } from "../hooks/useMedia";

export const getMediaKey = ({ id, mediaType }: { id: number; mediaType: string }) =>
  `${mediaType}-${id}`;

export const extractUniqueMedia = (dataMedia: InfiniteData<MediaPage> | undefined) => {
  const allMediaRaw = dataMedia?.pages.flatMap((page) => page.media) ?? [];
  const allMedia = Array.from(new Map(allMediaRaw.map((m) => [getMediaKey(m), m])).values());
  return allMedia;
};
