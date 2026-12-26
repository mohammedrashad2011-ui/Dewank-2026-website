import type { Metadata } from "next";
import { PolicyPage } from "@/app/components/name-gift/policy-page";
import { enMetadata } from "../../_en/metadata";

// For buyers, not for search results: the page carries an address that has nothing to do with the studio's services.
export const metadata: Metadata = {
  ...enMetadata("Refunds and exchanges", "When an order for a Dewank digital product can be cancelled or refunded, and how to ask.", "/en/products/refunds"),
  robots: { index: false, follow: true },
};
export default function Page() { return <PolicyPage locale="en" page="refunds" />; }
