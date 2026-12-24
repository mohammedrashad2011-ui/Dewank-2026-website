import { ShelfPage, shelfText } from "@/app/components/name-gift/shelf-page";
import { enMetadata } from "../_en/metadata";

export const metadata = enMetadata(shelfText.en.title, shelfText.en.description, shelfText.en.path);
export default function Page() { return <ShelfPage locale="en" />; }
