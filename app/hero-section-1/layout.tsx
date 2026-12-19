import SeriesRoot from "../hero-section-2/SeriesRoot";
import { LanguageProvider } from "../i18n";

export default function SeriesLayout({ children }: { children: React.ReactNode }) {
  return (
    <SeriesRoot>
      <LanguageProvider>{children}</LanguageProvider>
    </SeriesRoot>
  );
}
