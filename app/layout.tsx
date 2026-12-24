import type { Metadata } from "next";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageDates from "@/components/seo/PageDates";
import BackToTop from "@/components/layout/BackToTop";
import { LanguageProvider } from "@/app/i18n";
import { HOME, OPEN_GRAPH, ROBOTS, SITE_URL, X_HANDLE } from "@/lib/site-config";
import { themeInitScript } from "@/lib/theme";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...HOME,
  robots: ROBOTS,
  openGraph: { ...OPEN_GRAPH },
  twitter: { card: "summary_large_image", ...(X_HANDLE && { site: X_HANDLE, creator: X_HANDLE }) },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" href="/fonts/inter-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/bebas-neue-1.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <PageDates />
        <SmoothScroll />
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
        <BackToTop />
      </body>
    </html>
  );
}
