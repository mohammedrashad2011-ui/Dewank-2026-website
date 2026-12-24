// The sample month on the 30-day content offer: the plan shared by every business type, and the types used by the copy
// files (month-copy-ar.ts, month-copy-en.ts). The package is 10 posts, 5 stories and one reel; the plan holds exactly
// that, so the calendar is a true picture of what the client receives. The businesses are fictional.

export type Locale = "ar" | "en";
export type SectorKey = "food" | "clinic" | "store";
export type Kind = "post" | "story" | "reel";

/** How a piece is composed. The stylesheet has one block of rules for each. */
export type Layout =
  | "cover" | "tip" | "plate" | "frame" | "answer" | "versus" | "offer" | "scene" | "split" | "closing"
  | "poll" | "question" | "moment" | "notice" | "slider"
  | "reel";

export type Piece = {
  /** Headline on the design, one entry for each line. */
  head: readonly string[];
  /** Second line on the design. For a poll and a comparison: the two sides, for the reel: the three shots. */
  sub: readonly string[];
  /** Why the piece is in the plan. */
  idea: string;
  /** The text under the post. {name} becomes the business name. */
  caption: string;
  /** Call to action. */
  action: string;
};

export type MonthCopy = {
  name: string;
  placeholder: string;
  sectors: string;
  sector: Readonly<Record<SectorKey, { tab: string; sample: string; pieces: readonly Piece[] }>>;
  weekdays: readonly string[];
  kind: Readonly<Record<Kind, string>>;
  day: string;
  labels: { idea: string; caption: string; action: string };
  count: readonly (readonly [string, string])[];
  hint: string;
  note: string;
  replay: string;
  cta: string;
  /** With {name}. */
  ctaNamed: string;
};

export const sectorOrder: readonly SectorKey[] = ["food", "clinic", "store"];

/** Day of the month and composition of each piece. Day 1 is a Sunday. */
export const plan: readonly { day: number; kind: Kind; layout: Layout }[] = [
  { day: 1, kind: "post", layout: "cover" },
  { day: 3, kind: "story", layout: "poll" },
  { day: 5, kind: "post", layout: "tip" },
  { day: 6, kind: "post", layout: "plate" },
  { day: 8, kind: "story", layout: "question" },
  { day: 10, kind: "reel", layout: "reel" },
  { day: 12, kind: "post", layout: "frame" },
  { day: 13, kind: "story", layout: "moment" },
  { day: 15, kind: "post", layout: "answer" },
  { day: 17, kind: "post", layout: "versus" },
  { day: 19, kind: "story", layout: "notice" },
  { day: 20, kind: "post", layout: "offer" },
  { day: 22, kind: "post", layout: "scene" },
  { day: 24, kind: "story", layout: "slider" },
  { day: 26, kind: "post", layout: "split" },
  { day: 28, kind: "post", layout: "closing" },
];

/** Photos of each layout: files /offers/content/<sector>-<number>-<width>.webp. The reel has three shots. */
export const photos: Readonly<Record<SectorKey, Partial<Record<Layout, readonly number[]>>>> = {
  food: { cover: [2], plate: [3], reel: [2, 5, 1], frame: [4], moment: [5], offer: [1], scene: [7], split: [6] },
  clinic: { cover: [1], plate: [3], reel: [2, 5, 3], frame: [4], moment: [5], offer: [2], scene: [7], split: [6] },
  store: { cover: [1], plate: [3], reel: [5, 4, 6], frame: [2], moment: [4], offer: [5], scene: [7], split: [6] },
};
