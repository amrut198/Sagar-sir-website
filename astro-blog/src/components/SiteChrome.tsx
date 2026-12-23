import { LanguageProvider } from "@/app/i18n";
import BackToTop from "@/components/layout/BackToTop";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export function SiteHeader() {
  return (
    <LanguageProvider>
      <Header />
    </LanguageProvider>
  );
}

export function SiteFooter() {
  return (
    <LanguageProvider>
      <Footer />
      <BackToTop />
    </LanguageProvider>
  );
}
