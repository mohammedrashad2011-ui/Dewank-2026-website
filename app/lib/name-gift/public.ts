import { isPreviewBuild } from "@/app/lib/site-environment";
import { allNames, isApproved, pageSlugs, spellings, styles } from "./catalog.mjs";
import previews from "./previews.json";

export type GiftName = {
  slug: string; en: string; ar: string; say: string; g: string; origin: string; meaning: string; meaningAr: string;
  aliases?: string[]; classic?: string; classicSay?: string; note?: string;
};
export type Shape = { d: string; b: [number, number, number, number] };
export type Shapes = Record<string, Shape>;
/** What the browser needs to know about a name: how it is written, in English and Arabic, and how it sounds. */
export type PickName = { slug: string; en: string; ar: string; say: string; origin: string; spellings: string[] };

/** The live site shows only names the owner has approved. A preview build shows all of them, so he can review them. */
export const publicNames = (allNames as GiftName[]).filter(name => isPreviewBuild || isApproved(name.slug));
export const isPublic = (slug: string) => publicNames.some(name => name.slug === slug);
export const pickNames: PickName[] = publicNames.map(name => ({ slug: name.slug, en: name.en, ar: name.ar, say: name.say, origin: name.origin, spellings: spellings(name) }));
export const shapesOf = (slug: string) => previews[slug as keyof typeof previews] as unknown as Shapes;

/** Names with a free page of their own. The rest are in the list and in the tool. */
export const pageNames = pageSlugs.flatMap(slug => publicNames.filter(name => name.slug === slug));
export const namePath = (slug: string) => `/en/names-in-arabic/${slug}`;

export { styles };
