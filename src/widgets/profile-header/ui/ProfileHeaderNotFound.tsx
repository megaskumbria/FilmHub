import { useTranslations } from "next-intl";

export const ProfileHeaderNotFound = () => {
  const t = useTranslations("collections.profile");

  return (
    <header className="flex min-h-56 flex-col items-center justify-center rounded-3xl border border-border bg-surface px-4 py-10 sm:min-h-72 sm:px-8">
      <h1 className="text-center font-geologica text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {t("notFound")}
      </h1>
      <p className="mt-2 max-w-sm text-center text-sm leading-6 text-zinc-muted">
        {t("notFoundHint")}
      </p>
    </header>
  );
};
