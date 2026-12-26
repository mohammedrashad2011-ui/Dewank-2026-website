# Arabic name gift (Dewank Products)

One product: a first name in Arabic calligraphy as print, phone, tattoo and card files. $15, US dollars only, paid with PayPal or by card through XPay.

## Names
- `app/lib/name-gift/more-pages.json` lists the names that got a free page after the first 30. Add new ones at the end, then run `pictures.mjs` and `scripts/share-images/build.mjs`.
- `names.tsv` is the list. After an edit run `python -I scripts/name-gift/build.py`, then `node scripts/name-gift/pictures.mjs`.
- `app/lib/name-gift/approved.json` holds the names the owner has read and approved. Only these appear on the live site and can be sold. A preview build shows every name, for review.
- All 100 names were approved on 24 Dec 2026. A new name goes in the list only after the owner has read it. If the list were empty, the product pages would not exist on the live site (404) and would stay out of the sitemap.

## Settings on the server
| Name | Value |
| --- | --- |
| `NAME_GIFT_SALES` | `true` opens the checkout. Anything else keeps it closed. |
| `NAME_GIFT_PAYMENTS` | `xpay` for XPay. Anything else, or nothing, means PayPal. |
| `NAME_GIFT_SECRET` | A long random text, 32 characters or more. It signs the download links. Changing it stops old links. |

After any change here, build the site again: until then the product page keeps its old state ("Checkout opens soon").

PayPal:

| Name | Value |
| --- | --- |
| `PAYPAL_API_BASE` | `https://api-m.paypal.com` (real money) or `https://api-m.sandbox.paypal.com` (test) |
| `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET` | From the PayPal developer page. Only on the server, never in the repository. |

XPay:

| Name | Value |
| --- | --- |
| `XPAY_SECRET_KEY` | The secret key (`sk_`) from the XPay dashboard, Developers, API keys, or better a restricted one (`rk_`) that may only write checkout sessions. `sk_live_` takes real money. `sk_test_` works only in a preview build on a computer: XPay's test cards are public, so on the live site they would give the files away. |
| `XPAY_WEBHOOK_SECRET` | The `whsec_` signing secret of the notice address `https://dewank.com/api/name-gift/xpay-notice` (Developers, Webhooks; events `checkout.session.completed` and `checkout.session.async_payment_succeeded`). Real sales stay closed without it. |

The delivery email uses the site's existing `SMTP_*` settings. Without them the buyer still gets the download on screen.

## Testing without money
1. Start a stand-in on this computer: `node scripts/name-gift/mock-paypal.mjs` or `node scripts/name-gift/mock-xpay.mjs`.
2. Build and start the site with `DEWANK_SITE_ENV=preview`, `NAME_GIFT_SALES=true`, a 32-character `NAME_GIFT_SECRET`, and:
   - PayPal: `PAYPAL_API_BASE=http://127.0.0.1:8899` with any client ID and secret.
   - XPay: `NAME_GIFT_PAYMENTS=xpay`, `XPAY_API_BASE=http://127.0.0.1:8898` and any key that starts with `sk_test_`. Leave `XPAY_API_BASE` out and use the real test key to pay on XPay's own test page with its published test cards.
3. `node --test tests/name-gift.test.mjs`

## How a sale works
The order route creates an order at the fixed price. The buyer pays on the provider's page and returns to the download page, which asks the server to make sure of the payment. Files are released only for a completed payment of the exact price. The download link is signed and works for 30 days. Nothing about buyers is stored here: the provider keeps the record.

PayPal takes the money when the buyer returns. XPay takes it on its own page, before the buyer returns, so XPay also sends the site a signed notice. The notice emails the link to a buyer who paid and closed the page. The price is in US dollars, and XPay charges the card the same amount in Egyptian pounds.

## Fonts
The six styles come from open fonts under the SIL Open Font License, in `fonts/`. The files sold are drawings made with them, never the fonts.
