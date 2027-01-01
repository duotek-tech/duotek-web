import { campaignName } from "@/lib/campaign";

/** Address of the Google Sheet script that saves every enquiry and mails it to sales (it ends with /exec). */
const sheetUrl = "https://script.google.com/macros/s/AKfycbyc0VYhFOqkodzfkvNZtUHGO7rGOXL-ZHBbFh49ZEnkLWtJZcZ1ghMaiFB1QpO_Aq68cw/exec";

async function confirmed(response: Response) {
  const result = await response.json() as { success?: boolean };
  if (!response.ok || !result.success) throw new Error("The enquiry was not accepted.");
}

/** Names the website and the marked link (ad, post or listing) that brought the visitor here, when we know them. It needs no cookies. */
function cameFrom() {
  let website = "";
  try { website = new URL(document.referrer).hostname; } catch { /* opened directly */ }
  const notes = [];
  if (website && website !== window.location.hostname) notes.push(`came from ${website}`);
  if (campaignName()) notes.push(`link: ${campaignName()}`);
  return notes.length ? ` (${notes.join(", ")})` : "";
}

/** Sends an enquiry by email and to the sheet. One confirmed delivery is enough, so one broken service never loses an enquiry. */
export function deliverEnquiry(form: FormData) {
  const row = new URLSearchParams({ website: window.location.hostname, page: window.location.pathname + cameFrom() });
  for (const field of ["name", "email", "phone", "service", "message"]) row.set(field, String(form.get(field) ?? "").slice(0, 5000));
  const deliveries = [
    fetch("https://api.web3forms.com/submit", { method: "POST", body: form, headers: { Accept: "application/json" } }),
    fetch(sheetUrl, { method: "POST", body: row, keepalive: true }),
  ].map((delivery) => delivery.then(confirmed));
  return new Promise<void>((resolve, reject) => {
    let open = deliveries.length;
    for (const delivery of deliveries) delivery.then(resolve, () => { open -= 1; if (!open) reject(new Error("Your message could not be sent. Please try again or contact our team directly.")); });
  });
}
