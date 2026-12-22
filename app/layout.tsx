import type { Metadata } from "next";
import { Anton, Inter, Kaushan_Script, Manrope } from "next/font/google";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/layout/BackToTop";
import { LanguageProvider } from "@/app/i18n";
import { SHARE_IMAGE, SITE_URL } from "@/lib/site-config";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const script = Kaushan_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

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
      className={`${manrope.variable} ${inter.variable} ${anton.variable} ${script.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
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
