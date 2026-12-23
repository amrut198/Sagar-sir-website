import type { Metadata } from "next";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { LanguageProvider } from "@/app/i18n";
import { SHARE_IMAGE, SITE_URL } from "@/lib/site-config";
import { themeInitScript } from "@/lib/theme";
import "./site.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Sagar Babar | Marathi Business Coach and Courses",
  description:
    "Learn to start and grow a business in simple Marathi with Sagar Babar. Courses from ₹499, six-month mentorship and a free WhatsApp community.",
  openGraph: { images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image" },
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
