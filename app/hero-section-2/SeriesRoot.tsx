import { Bebas_Neue, Instrument_Serif, Inter } from "next/font/google";
import "./series.css";

const bebas = Bebas_Neue({
  variable: "--font-series-display",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-series-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const serif = Instrument_Serif({
  variable: "--font-series-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export default function SeriesRoot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`series-root ${bebas.variable} ${inter.variable} ${serif.variable} ${className}`}>{children}</div>;
}
