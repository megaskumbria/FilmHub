import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { privateMetadata } from "@/shared/config/seo";
import { getCurrentUser } from "@/shared/lib/getCurrentUser";

interface Props {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return privateMetadata(locale, "/settings");
}

export default async function SettingsLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!(await getCurrentUser())) {
    redirect(`/${locale}`);
  }

  return children;
}
