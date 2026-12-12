import { useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Link2, Plus, X } from "lucide-react";
import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  PopoverHeader,
  PopoverTitle,
} from "@/shared/ui";
import { cn } from "@/shared/lib/utils";
import { parseHostname } from "../lib/getSocialLinkIcon";
import { SocialLinkIcon } from "./SocialLinkIcon";

const MAX_SOCIAL_LINKS = 4;

interface Props {
  links: string[];
  onChange: (links: string[]) => void;
}

export const SocialLinksPopover = ({ links, onChange }: Props) => {
  const t = useTranslations("collections.profile");
  const [focusIndex, setFocusIndex] = useState<number | null>(null);

  const handleUpdateLink = (index: number, url: string): void => {
    onChange(links.map((link, i) => (i === index ? url : link)));
  };

  const handleRemoveLink = (index: number): void => onChange(links.filter((_, i) => i !== index));

  const handleAddLink = (): void => {
    setFocusIndex(links.length);
    onChange([...links, ""]);
  };

  const isLimitReached = links.length >= MAX_SOCIAL_LINKS;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="subtle" size="sm" className="h-9 gap-2 rounded-full px-4">
          <Link2 className="size-4" />
          <span className="text-sm whitespace-nowrap">{t("editLinks")}</span>
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border-border bg-surface p-0 shadow-popover sm:w-84"
      >
        <PopoverHeader className="flex-row items-start justify-between gap-4 px-4 pt-4 pb-3">
          <div className="min-w-0">
            <PopoverTitle className="text-[15px] font-semibold tracking-tight text-foreground">
              {t("socialLinks")}
            </PopoverTitle>
            <p className="mt-0.5 text-xs text-zinc-muted">{t("linksHint")}</p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5 pt-0.5">
            <span className="font-unbounded text-sm leading-none text-zinc-muted tabular-nums">
              <span className="text-foreground">{links.length}</span>/{MAX_SOCIAL_LINKS}
            </span>
          </div>
        </PopoverHeader>

        <div className="px-2 pb-2">
          {links.length === 0 ?
            <div className="flex flex-col items-center rounded-xl border border-dashed border-white/10 px-4 py-7 text-center">
              <span className="grid size-10 place-items-center rounded-full bg-white/5 text-zinc-muted">
                <Link2 className="size-4" />
              </span>
              <p className="mt-3 text-sm font-medium text-foreground">{t("noLinks")}</p>
            </div>
          : <ul className="flex flex-col gap-0.5">
              <AnimatePresence initial={false}>
                {links.map((url, index) => {
                  const hostname = parseHostname(url);

                  return (
                    <motion.li
                      key={index}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <div className="group/link flex min-w-0 items-center gap-3 rounded-[10px] px-2 py-2 transition-colors focus-within:bg-white/5 hover:bg-white/4">
                        <SocialLinkIcon
                          url={url}
                          className="size-9 shrink-0 rounded-[10px] ring-1 ring-white/10"
                        />

                        <label className="flex min-w-0 flex-1 cursor-text flex-col">
                          <span
                            className={cn(
                              "truncate text-sm leading-5 font-medium",
                              hostname ? "text-foreground" : "text-zinc-muted",
                            )}
                          >
                            {hostname ?? t("newLink")}
                          </span>

                          <Input
                            variant="bare"
                            inputSize="none"
                            placeholder="https://..."
                            value={url}
                            autoFocus={focusIndex === index}
                            onFocus={() => setFocusIndex(null)}
                            onChange={(e) => handleUpdateLink(index, e.target.value)}
                            className="h-4.5 min-w-0 truncate text-xs leading-4.5 font-normal text-zinc-muted focus-visible:text-foreground"
                          />
                        </label>

                        <Button
                          variant="transparent"
                          size="none"
                          aria-label={t("removeLink")}
                          onClick={() => handleRemoveLink(index)}
                          className="size-7 shrink-0 rounded-full text-zinc-muted transition-[opacity,color,background-color] hover:bg-white/8 hover:text-foreground focus-visible:opacity-100 group-focus-within/link:opacity-100 group-hover/link:opacity-100 [@media(hover:hover)]:opacity-0"
                        >
                          <X className="size-3.5" />
                        </Button>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          }
        </div>

        <div className="border-t border-white/6 p-2">
          {isLimitReached ?
            <p className="px-2 py-2 text-center text-sm text-zinc-muted">{t("maxLinks")}</p>
          : <Button
              type="button"
              variant="transparent"
              size="none"
              onClick={handleAddLink}
              className="group/add h-10 w-full justify-start gap-3 rounded-xl px-2 text-sm font-medium text-zinc-muted transition-colors hover:bg-white/4 hover:text-foreground"
            >
              <span className="grid size-9 place-items-center rounded-[10px] border border-dashed border-white/20 transition-colors group-hover/add:border-accent/60 group-hover/add:text-accent">
                <Plus className="size-4" />
              </span>
              {t("addLink")}
            </Button>
          }
        </div>
      </PopoverContent>
    </Popover>
  );
};
