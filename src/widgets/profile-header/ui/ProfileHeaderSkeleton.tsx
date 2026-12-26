import { Skeleton } from "@/shared/ui";

export const ProfileHeaderSkeleton = () => {
  return (
    <header className="relative overflow-hidden rounded-3xl border border-border bg-surface">
      <Skeleton className="h-56 w-full rounded-none bg-white/8 sm:h-72" />

      <div className="relative z-10 -mt-20 min-w-0 px-4 pb-5 sm:px-8 sm:pb-8 lg:px-10">
        <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-end sm:gap-6">
          <Skeleton className="size-24 shrink-0 rounded-3xl bg-white/8 ring-4 ring-surface sm:size-28" />

          <div className="flex min-w-0 flex-1 flex-col gap-2 pb-1">
            <Skeleton className="h-8 w-48 max-w-full rounded-md bg-white/8 sm:h-9" />
            <Skeleton className="h-4 w-28 rounded bg-white/8" />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-5 border-t border-border/60 pt-4 sm:mt-7 sm:pt-5">
          <Skeleton className="h-5 w-16 rounded bg-white/8" />
          <Skeleton className="h-5 w-20 rounded bg-white/8" />
          <Skeleton className="h-5 w-24 rounded bg-white/8" />
        </div>
      </div>
    </header>
  );
};
