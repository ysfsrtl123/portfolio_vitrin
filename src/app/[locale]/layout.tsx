import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/src/app/globals.css";
import { ThemeProvider } from "@/src/components/ThemeProvider";
import { NextIntlClientProvider } from 'next-intl';
import Navbar from "@/src/components/Navbar";
import { getMessages, getTranslations } from 'next-intl/server';

const inter = Inter({ subsets: ["latin"] });

// Viewport ayarları
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
};

// DİNAMİK VE ANONİM SEO METADATA
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'SEO' });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-portfolio-domain.com';

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t('defaultTitle') || "Developer Portfolio | John Doe",
      template: t('titleTemplate') || "%s | John Doe",
    },
    description: t('description') || "Full-Stack Developer Portfolio",
    authors: [{ name: 'John Doe', url: siteUrl }],
    creator: 'John Doe',
    openGraph: {
      type: "website",
      locale: locale,
      url: siteUrl,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "256x256" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-black dark:bg-gray-950 dark:text-white transition-colors duration-300 min-h-screen flex flex-col`}>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <div className="flex-grow">
              {children}
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}