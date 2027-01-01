import { notFound } from "next/navigation";
import { NamePage, nameDescription, nameTitle } from "@/app/components/name-gift/name-page";
import { namePath, pageNames } from "@/app/lib/name-gift/public";
import { enMetadata } from "../../_en/metadata";

export const dynamicParams = false;
export const generateStaticParams = () => pageNames.map(name => ({ name: name.slug }));
type Props = { params: Promise<{ name: string }> };
const find = async ({ params }: Props) => {
  const { name: slug } = await params;
  return pageNames.find(name => name.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props) {
  const name = await find(props);
  return enMetadata(nameTitle(name), nameDescription(name), namePath(name.slug));
}

export default async function Page(props: Props) {
  return <NamePage name={await find(props)} />;
}
