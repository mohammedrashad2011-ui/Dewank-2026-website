// The list of names and the rules for selling them. Server side: pages in the browser use product.mjs, which is small.
import names from "./names.json" with { type: "json" };
import approvals from "./approved.json" with { type: "json" };
import morePages from "./more-pages.json" with { type: "json" };

export * from "./product.mjs";
import { plain } from "./product.mjs";

const bySlug = new Map(names.map(name => [name.slug, name]));
/** The accepted ways to write a name in English, the usual one first. */
export const spellings = name => [name.en, ...(name.aliases ?? [])];
const spelled = (name, spelling) => spelling === name.en ? name : { ...name, en: spelling };
const bySpelling = new Map(names.flatMap(name => spellings(name).map(spelling => [plain(spelling), spelled(name, spelling)])));
const byArabic = new Map(names.map(name => [name.ar, name]));

export const allNames = names;
/** One name, written the way the buyer writes it ("Sofia" for sophia). A spelling that is not ours gives null. */
export function getName(slug, spelling) {
  const name = bySlug.get(slug) ?? null;
  if (!name || spelling === undefined) return name;
  return spellings(name).includes(spelling) ? spelled(name, spelling) : null;
}
/** The name behind what a visitor typed, in English (any listed spelling, kept as typed) or in Arabic. */
export const findName = text => bySpelling.get(plain(String(text ?? ""))) ?? byArabic.get(String(text ?? "").trim()) ?? null;

const approved = new Set(approvals.approved);
/** Only names the owner has read and approved can be sold. */
export const isApproved = slug => approved.has(slug);

/** Letters Arabic does not have, and what is written instead. */
export function letterNotes(name) {
  const notes = [];
  if (/v/i.test(name.en) && name.ar.includes("ف")) notes.push("v");
  if (/p(?!h)/i.test(name.en) && name.ar.includes("ب")) notes.push("p");
  return notes;
}

/** A meaning short and certain enough to print. Uncertain origins stay off the poster and are explained on the page. */
export const hasPlainMeaning = name => !/uncertain|debated|possibly|first used|invented|different|short form|family name|from the|from lucania/i.test(name.meaning);

/** The meaning as the end of a sentence: small first letter, names such as God, Christ and Mars kept, one closing mark. */
export const meaningEnding = ({ meaning }) => (/^God\b/.test(meaning) ? meaning : meaning[0].toLowerCase() + meaning.slice(1)) + (meaning.endsWith("?") ? "" : ".");

/** Without its last two dots, Lily reads as Layla. For the other names those dots may be left out. */
export const needsLastDots = name => name.slug === "lily";

/**
 * Names that get a free page of their own at /en/names-in-arabic, once approved. Later names go at the end of
 * more-pages.json: the order picks the colour of each picture and the "More names" links.
 */
export const pageSlugs = ["sarah", "maria", "emma", "olivia", "sophia", "anna", "jessica", "jennifer", "elizabeth", "emily", "amanda", "hannah", "grace", "rachel", "laura",
  "adam", "daniel", "david", "michael", "james", "john", "joseph", "thomas", "matthew", "noah", "ryan", "alexander", "gabriel", "paul", "anthony", ...morePages];
