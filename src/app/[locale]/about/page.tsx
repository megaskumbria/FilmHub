import { AboutProject } from "@/widgets";
import { pageMetadata } from "@/shared/config/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return pageMetadata(locale, "about", "/about");
}

export default function AboutPage() {
  return <AboutProject />;
}
