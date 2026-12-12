"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { IconCheck, IconFolder, IconUserMinus, IconUserPlus } from "@tabler/icons-react";
import { type FollowUser, useFollowProfile } from "@/shared/hooks";
import { getAvatarColor } from "@/shared/lib";
import { cn } from "@/shared/lib/utils";
import { Avatar, AvatarFallback, AvatarImage, Button } from "@/shared/ui";
import { useRequireAuth } from "@/features/auth";

interface Props {
  user: FollowUser;
}

export const UserRow = ({ user }: Props) => {
  const t = useTranslations("collections.profile");

  const { mutate: followProfile } = useFollowProfile();
  const ensureAuth = useRequireAuth();

  const { nickname, tag, collectionsCount, userId, isFollowing, isMe, avatarUrl } = user;

  const handleFollowProfile = (): void => {
    if (!ensureAuth()) return;
    followProfile(userId);
  };

  return (
    <li>
      <div className="group/user flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-white/4">
        <Link
          href={`/collections/${userId}`}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Avatar className="size-11 overflow-hidden rounded-[14px] ring-1 ring-white/8 transition-[scale] duration-200 group-hover/user:scale-105">
            {avatarUrl && (
              <AvatarImage
                className="object-cover"
                src={avatarUrl}
                alt=""
                referrerPolicy="no-referrer"
              />
            )}
            <AvatarFallback
              className="rounded-[14px] font-unbounded text-sm font-semibold text-white"
              style={{ backgroundColor: getAvatarColor(userId) }}
            >
              {nickname.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <p className="truncate text-[15px] leading-5 font-semibold text-foreground">
              {nickname}
            </p>

            <p className="flex min-w-0 items-center gap-1.5 text-[13px] leading-5 text-zinc-muted">
              <span className="truncate">@{tag}</span>

              <span aria-hidden className="size-0.5 shrink-0 rounded-full bg-zinc-muted/60" />
              <span
                title={t("collections", { count: collectionsCount })}
                className="flex shrink-0 items-center gap-1 whitespace-nowrap"
              >
                <IconFolder className="size-3.5" stroke={1.75} />
                <span className="tabular-nums">{collectionsCount}</span>
                <span className="sr-only">{t("collections", { count: collectionsCount })}</span>
              </span>
            </p>
          </div>
        </Link>

        {isMe ?
          <span className="shrink-0 rounded-full border border-white/8 px-3 py-1.5 text-xs font-medium text-zinc-muted">
            {t("you")}
          </span>
        : <Button
            type="button"
            size="none"
            onClick={handleFollowProfile}
            aria-pressed={isFollowing}
            className={cn(
              "group/follow h-8 min-w-28 shrink-0 justify-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold whitespace-nowrap transition-[color,background-color,border-color,scale] duration-150 active:scale-95",
              isFollowing ?
                "border-white/10 text-zinc-muted hover:border-white/20 hover:bg-white/8 hover:text-foreground"
              : "border-accent/35 bg-accent/12 text-violet-200 hover:border-accent/60 hover:bg-accent/25 hover:text-white",
            )}
          >
            {isFollowing ?
              <>
                <IconCheck className="size-3.5 group-hover/follow:hidden" stroke={2.25} />
                <span className="group-hover/follow:hidden">{t("following")}</span>
                <IconUserMinus className="hidden size-3.5 group-hover/follow:block" stroke={2} />
                <span className="hidden group-hover/follow:inline">{t("unfollow")}</span>
              </>
            : <>
                <IconUserPlus className="size-3.5" stroke={2} />
                <span>{t("follow")}</span>
              </>
            }
          </Button>
        }
      </div>
    </li>
  );
};
