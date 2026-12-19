import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Button } from "@/shared/ui";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations("notFound");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 pt-16">
      <h1 className="text-center font-unbounded text-2xl font-semibold tracking-tight text-foreground">
        {t("title")}
      </h1>

      <p className="mt-2 max-w-sm text-center text-sm leading-6 text-zinc-muted">
        {t("description")}
      </p>

      <Button asChild variant="subtle" className="mt-6 h-9 rounded-lg px-4 text-sm">
        <Link href={`/${locale}/catalog`}>{t("catalog")}</Link>
      </Button>
    </main>
  );
}
