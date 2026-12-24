import { allNames } from "@/app/lib/name-gift/catalog.mjs";
import previews from "@/app/lib/name-gift/previews.json";

// Screen-size drawings of one name in the six styles, loaded when a visitor picks that name.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => allNames.map(({ slug }: { slug: string }) => ({ slug }));

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return Response.json(previews[slug as keyof typeof previews], { headers: { "X-Robots-Tag": "noindex" } });
}
