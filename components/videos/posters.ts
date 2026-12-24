import { fifteen, founders, topics, type Video } from "./data";

export const filters = ["All", "Money", "Sales", "Marketing", "Growth", "15 Problems", "Founders"] as const;
export type Filter = (typeof filters)[number];

/* A poster is either him cut out on a flat colour, or a photo that fills the frame. */
export type Poster = { video: Video; title: string; src: string; photo: boolean; bg: string; dark: boolean; tags: Filter[] };

const colours = [
  { bg: "#e5132b", dark: false },
  { bg: "#f4f1ec", dark: true },
  { bg: "#34343c", dark: false },
  { bg: "#6e0d1d", dark: false },
  { bg: "#d6d3cc", dark: true },
  { bg: "#16161d", dark: false },
];

const subjects = (id: string): Filter[] => topics.filter((t) => t.videos.some((v) => v.id === id)).map((t) => t.name as Filter);

const lessons: Poster[] = fifteen.map((f, k) => ({ video: f.video, title: f.word, src: `/images/video-cutouts/${f.video.id}.webp`, photo: false, ...colours[k % colours.length], tags: ["15 Problems", ...subjects(f.video.id)] }));

const short: [string, string, number][] = [
  ["9WjnfdR8Kb0", "Why no growth?", 5],
  ["YbREiVQ-8_0", "Beat your competitor", 0],
  ["84Vhig0wESA", "Lessons from Titan", 1],
  ["MCaxFRY7624", "Raise capital", 4],
  ["1Cf5zZPERnQ", "Customers come to you", 2],
  ["H4pFpFZRD9I", "The Marwari way", 1],
  ["4CLnSkJwGws", "Better than an MBA", 5],
  ["6-FNRXdyupA", "Sell anything to anyone", 5],
];
const singles: Poster[] = short.map(([id, title, c]) => {
  const video = topics.flatMap((t) => t.videos).find((v) => v.id === id)!;
  const photo = id === "6-FNRXdyupA";
  return { video, title, src: `/images/video-cutouts/${id}${photo ? "-photo" : ""}.webp`, photo, ...colours[c], tags: subjects(id) };
});

const guests: Poster[] = founders.map((f) => ({
  video: { ...f.video, title: `${f.name}: ${f.line.charAt(0).toLowerCase()}${f.line.slice(1)}` },
  title: f.name,
  src: f.video.id === "kCdxwQZtofs" ? "/images/video-cutouts/kCdxwQZtofs-photo.webp" : `/images/podcast-guests/${f.video.id}.webp`,
  photo: true,
  bg: "#16161d",
  dark: false,
  tags: ["Founders"],
}));

export const COLS = 8;
export const ROWS = 4;

/* Laid out like a chessboard, column by column, so two lessons in the same yellow T-shirt never sit side by side. */
export const posters: Poster[] = (() => {
  const others = guests.flatMap((g, k) => (singles[k] ? [g, singles[k]] : [g]));
  const last = others.pop()!;
  const yellow = [...lessons, last];
  return Array.from({ length: COLS * ROWS }, (_, i) => ((Math.floor(i / ROWS) + (i % ROWS)) % 2 ? yellow : others).shift()!);
})();

export const posterOf = (id: string) => posters.find((p) => p.video.id === id);
