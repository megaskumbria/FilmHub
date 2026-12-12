"use client";

import { useAuthStore } from "@/features/auth";
import { Avatar, AvatarFallback } from "@/shared/ui";
import { getAvatarColor } from "@/shared/lib";
import { cn } from "@/shared/lib/utils";

interface Props {
  className?: string;
}

export const AccountIdentity = ({ className }: Props) => {
  const { id, nickname, email, avatarUrl } = useAuthStore((state) => state.user);
  const letter = nickname?.charAt(0).toUpperCase();

  return (
    <div className={cn("flex min-w-0 items-center gap-3", className)}>
      <Avatar size="lg" className="ring-2 ring-accent/30 ring-offset-2 ring-offset-background">
        {avatarUrl ?
          <img
            src={avatarUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="size-full rounded-full object-cover"
          />
        : <AvatarFallback
            style={{ backgroundColor: getAvatarColor(id ?? "") }}
            className="text-sm font-semibold text-primary"
          >
            {letter}
          </AvatarFallback>
        }
      </Avatar>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{nickname}</p>
        <p className="truncate text-xs text-zinc-muted">{email}</p>
      </div>
    </div>
  );
};
