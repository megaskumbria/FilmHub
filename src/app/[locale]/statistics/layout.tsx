import type { ReactNode } from "react";
import { privateMetadata } from "@/shared/config/seo";

interface Props {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return privateMetadata(locale, "/statistics");
}

export default function StatisticsLayout({ children }: Props) {
  return children;
}
