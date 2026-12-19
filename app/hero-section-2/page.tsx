import type { Metadata } from "next";
import SeriesPage from "./SeriesPage";

export const metadata: Metadata = {
  title: "Sagar — The Series",
  description:
    "Sagar Babar — Marathi SME Business Coach, entrepreneur and Chief AI Officer. A cinematic, streaming-inspired introduction.",
};

export default function HeroSectionTwo() {
  return <SeriesPage />;
}
