import type { Metadata } from "next";
import { PolicyPage } from "@/app/components/name-gift/policy-page";
import { createMetadata } from "@/app/lib/seo";

// For buyers, not for search results: the page carries an address that has nothing to do with the studio's services.
export const metadata: Metadata = {
  ...createMetadata({ title: "شروط شراء المنتجات الرقمية | ديوانك", description: "شروط شراء منتجات ديوانك الرقمية: السعر والدفع واستلام الملفات واستخدامها.", path: "/products/terms" }),
  robots: { index: false, follow: true },
};
export default function Page() { return <PolicyPage locale="ar" page="terms" />; }
