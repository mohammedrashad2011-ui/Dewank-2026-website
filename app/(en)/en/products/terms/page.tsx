import type { Metadata } from "next";
import { PolicyPage } from "@/app/components/name-gift/policy-page";
import { enMetadata } from "../../_en/metadata";

// For buyers, not for search results: the page carries an address that has nothing to do with the studio's services.
export const metadata: Metadata = {
  ...enMetadata("Terms for digital products", "Terms for buying Dewank’s digital products: price, payment, getting the files and using them.", "/en/products/terms"),
  robots: { index: false, follow: true },
};
export default function Page() { return <PolicyPage locale="en" page="terms" />; }
