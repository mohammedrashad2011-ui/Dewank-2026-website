import { isPreviewBuild } from "@/app/lib/site-environment";

/**
 * The seller's short address (governorate only) and phone in Egypt. XPay asks for both. They are shown on the digital
 * product page and its terms page only, never on the home page, footer, service pages or structured data.
 */
export const sellerAddress = { ar: "الدقهلية، مصر", en: "Dakahlia, Egypt" };
export const sellerPhone = { display: "+20 100 775 6865", tel: "+201007756865" };

/**
 * What XPay asks to see on the site appears together: the terms page, the refund page, the links to them and the price in
 * Egyptian pounds. While the address is empty, only a preview build shows them.
 */
export const showSeller = isPreviewBuild || Boolean(sellerAddress.ar && sellerAddress.en);
export const termsPath = "/products/terms", refundsPath = "/products/refunds";
