# Arabic name gift (Dewank Products)

One product: a first name in Arabic calligraphy as print, phone, tattoo and card files. $15, US dollars only, paid with PayPal.

## Names
- `app/lib/name-gift/more-pages.json` lists the names that got a free page after the first 30. Add new ones at the end, then run `pictures.mjs` and `scripts/share-images/build.mjs`.
- `names.tsv` is the list. After an edit run `python -I scripts/name-gift/build.py`, then `node scripts/name-gift/pictures.mjs`.
- `app/lib/name-gift/approved.json` holds the names the owner has read and approved. Only these appear on the live site and can be sold. A preview build shows every name, for review.
- All 100 names were approved on 24 Dec 2026. A new name goes in the list only after the owner has read it. If the list were empty, the product pages would not exist on the live site (404) and would stay out of the sitemap.

## Settings on the server
| Name | Value |
| --- | --- |
| `NAME_GIFT_SALES` | `true` opens the checkout. Anything else keeps it closed. |
| `PAYPAL_API_BASE` | `https://api-m.paypal.com` (real money) or `https://api-m.sandbox.paypal.com` (test) |
| `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` | From the PayPal developer page. Only on the server, never in the repository. After setting these, build the site again: until then the product page says "Checkout opens soon". |
| `NAME_GIFT_SECRET` | A long random text, 32 characters or more. It signs the download links. Changing it stops old links. |

The delivery email uses the site's existing `SMTP_*` settings. Without them the buyer still gets the download on screen.

## Testing without money
1. `node scripts/name-gift/mock-paypal.mjs` (a stand-in for PayPal on this computer).
2. Start the site with `DEWANK_SITE_ENV=preview`, `NAME_GIFT_SALES=true`, `PAYPAL_API_BASE=http://127.0.0.1:8899`, any client ID and secret, and a 32-character `NAME_GIFT_SECRET`.
3. `node --test tests/name-gift.test.mjs`

## How a sale works
The order route creates a PayPal order at the fixed price. The buyer pays on PayPal and returns to the download page, which asks the server to take the payment. Files are released only for a completed payment of the exact price. The download link is signed and works for 30 days. Nothing about buyers is stored here: PayPal keeps the record.

## Fonts
The six styles come from open fonts under the SIL Open Font License, in `fonts/`. The files sold are drawings made with them, never the fonts.
