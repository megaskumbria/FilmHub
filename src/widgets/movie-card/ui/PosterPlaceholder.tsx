interface Props {
  title: string;
  year?: number;
  showTitle?: boolean;
  hideOnHover?: boolean;
}

export const PosterPlaceholder = ({
  title,
  year,
  showTitle = true,
  hideOnHover = false,
}: Props) => {
  const hasYear = year != null && !Number.isNaN(year);

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,var(--color-surface-elevated)_0%,var(--color-surface)_58%,var(--color-surface-subtle)_100%)] px-5">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2.5 rounded-md border border-white/12"
      />

      {showTitle && (
        <div
          className={
            hideOnHover ?
              "flex max-w-full flex-col items-center gap-2 text-center transition-opacity duration-300 group-hover:opacity-0"
            : "flex max-w-full flex-col items-center gap-2 text-center"
          }
        >
          <p className="line-clamp-3 font-unbounded text-sm font-semibold leading-snug text-balance text-foreground">
            {title}
          </p>

          {hasYear && <p className="font-unbounded text-xs tabular-nums text-muted">{year}</p>}
        </div>
      )}
    </div>
  );
};
