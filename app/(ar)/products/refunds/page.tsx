import type { Metadata } from "next";
import { PolicyPage } from "@/app/components/name-gift/policy-page";
import { createMetadata } from "@/app/lib/seo";

// For buyers, not for search results: the page carries an address that has nothing to do with the studio's services.
export const metadata: Metadata = {
  ...createMetadata({ title: "الاستبدال والاسترجاع | ديوانك", description: "متى يمكن إلغاء طلب منتج رقمي من ديوانك واسترداد المبلغ، وكيف تطلب ذلك.", path: "/products/refunds" }),
  robots: { index: false, follow: true },
};
export default function Page() { return <PolicyPage locale="ar" page="refunds" />; }
