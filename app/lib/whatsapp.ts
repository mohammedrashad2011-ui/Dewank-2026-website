// Single source of truth for the Dewank WhatsApp business number and the wa.me link format.
// The link format is exactly the one the site has always used, because the GTM WhatsApp triggers
// match links whose address contains "wa.me". Do not change the host or the `?text=` shape here without
// checking the GTM triggers first.
export const WHATSAPP_NUMBER = "97339066649";

export function whatsappUrl(message: string, number: string = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
