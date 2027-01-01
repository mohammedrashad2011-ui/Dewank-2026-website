import { ShelfPage, shelfText } from "@/app/components/name-gift/shelf-page";
import { createMetadata } from "@/app/lib/seo";

export const metadata = createMetadata({ title: shelfText.ar.title, description: shelfText.ar.description, path: shelfText.ar.path, keywords: ["منتجات رقمية", "اسمك بالخط العربي", "منتجات ديوانك"] });
export default function Page() { return <ShelfPage locale="ar" />; }
