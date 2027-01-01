/**
 * Remembers which marked link (ad, post or listing) brought the visitor, so we can see what brings enquiries.
 * It is read once, when the website opens, and lives only in the memory of this visit: no cookie, nothing saved on the device.
 */
const adFields = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "gclid", "gbraid", "wbraid", "gad_source", "gad_campaignid"];
const opened = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);

/** Keeps letters, numbers and simple signs only, because anyone can write anything into a link. */
function label(field: string) {
  return (opened.get(field) ?? "").replace(/[^\p{L}\p{N} ._-]/gu, "").trim().slice(0, 40);
}

/** The ad part of the address for Analytics. Everything else after "?" stays out, because it could be personal. */
export function adQuery() {
  const kept = new URLSearchParams();
  for (const field of adFields) {
    const value = opened.get(field);
    if (value) kept.set(field, value.slice(0, 200));
  }
  const query = kept.toString();
  return query ? `?${query}` : "";
}

/** Short name for people, for example "meta / it-amc-january". Empty for a normal visit. */
export function campaignName() {
  const name = [label("utm_source"), label("utm_campaign")].filter(Boolean).join(" / ");
  return name || (["gclid", "gbraid", "wbraid"].some((field) => opened.has(field)) ? "Google ad" : "");
}

/** Adds the campaign name to the first WhatsApp message when the link is clicked. The visitor can read it and delete it. */
export function markWhatsAppLink(click: MouseEvent) {
  const name = campaignName();
  const link = click.target instanceof Element ? click.target.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]') : null;
  if (!name || !link) return;
  const url = new URL(link.href);
  const text = url.searchParams.get("text") ?? "";
  if (!text.includes("(Ref: ")) link.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text} (Ref: ${name})`)}`;
}
