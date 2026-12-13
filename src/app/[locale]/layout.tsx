import "@/app/styles/globals.css";
import { ReactNode } from "react";
import { preload } from "react-dom";
import type { Metadata } from "next";
import { getMessages, getTranslations } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { Inter, Manrope, Unbounded } from "next/font/google";
import { Header, AuthModal } from "@/widgets";
import { Toaster, TooltipProvider } from "@/shared/ui";
import { ReactQueryProvider, AuthProvider } from "@/shared/providers";
import { getCurrentUser } from "@/shared/lib/getCurrentUser";
import { languageAlternates, openGraphLocale, SITE_NAME, siteUrl } from "@/shared/config/seo";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

interface Props {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });
  const description = t("description");

  return {
    metadataBase: siteUrl(),
    applicationName: SITE_NAME,
    title: {
      default: SITE_NAME,
      template: `%s — ${SITE_NAME}`,
    },
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description,
      url: `/${locale}`,
      ...openGraphLocale(locale),
    },
    twitter: {
      card: "summary",
      title: SITE_NAME,
      description,
    },
  };
}

export default async function RootLayout({ children, params }: Props) {
  preload("/images/card-shirt.webp", { as: "image", fetchPriority: "high" });

  const messages = await getMessages();
  const locale = (await params).locale;

  const user = await getCurrentUser();

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${unbounded.variable} ${inter.variable}`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body>
        <ReactQueryProvider>
          <NextIntlClientProvider messages={messages}>
            {/* <ThemeProvider
            attribute="data-theme"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          > */}
            <TooltipProvider>
              <AuthProvider initialUser={user}>
                <Header initialUser={user} />
                {children}
                {/* </ThemeProvider> */}
              </AuthProvider>
            </TooltipProvider>

            <AuthModal />
            <Toaster />
          </NextIntlClientProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
