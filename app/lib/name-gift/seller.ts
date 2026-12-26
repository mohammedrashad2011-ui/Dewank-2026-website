import { isPreviewBuild } from "@/app/lib/site-environment";

/** The seller's short address in Egypt (governorate only). XPay asks for it. It is shown on the terms page only, never on the service pages. */
export const sellerAddress = { ar: "الدقهلية، مصر", en: "Dakahlia, Egypt" };

/**
 * What XPay asks to see on the site appears together: the terms page, the refund page, the links to them and the price in
 * Egyptian pounds. While the address is empty, only a preview build shows them.
 */
export const showSeller = isPreviewBuild || Boolean(sellerAddress.ar && sellerAddress.en);
export const termsPath = "/products/terms", refundsPath = "/products/refunds";
