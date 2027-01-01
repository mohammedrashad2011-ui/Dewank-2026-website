import { ProductPage } from "@/app/components/name-gift/product-page";
import { enMetadata } from "../../_en/metadata";

export const metadata = enMetadata("Your name in Arabic calligraphy: print, wallpaper and tattoo files",
  "Type a first name and see it in six Arabic calligraphy styles, free. Then get print-ready posters, wallpapers, a real-size tattoo sheet and a name card.", "/en/products/arabic-name-gift");
export default function Page() { return <ProductPage locale="en" />; }
