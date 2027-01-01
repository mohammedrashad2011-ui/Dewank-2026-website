// Steps of a purchase for the data layer: the product, the style and the step. The name a visitor types is never sent.
type Event =
  | { event: "product_name_view" } | { event: "product_checkout_start" } | { event: "product_checkout_cancel" }
  | { event: "product_purchase" } | { event: "product_file_download" } | { event: "product_notify_click" };

export function track(event: Event["event"], details: Record<string, string | number> = {}) {
  const win = window as Window & { dataLayer?: Record<string, unknown>[] };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ ...details, event });
}
