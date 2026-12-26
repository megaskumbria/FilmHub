import type { FlagDraft } from "../model/creation-flag-store";

export const draftToBadgeProps = (flag: FlagDraft, fallbackName: string) => ({
  flagName: flag.flagName || fallbackName,
  color: flag.selectedColor,
  bgOpacity: flag.bgOpacity,
  fontFamily: flag.selectedFont,
  icon: flag.selectedIcon,
});
