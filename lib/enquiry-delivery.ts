/** Address of the Google Sheet script that saves every enquiry and mails it to sales (it ends with /exec). */
const sheetUrl = "https://script.google.com/macros/s/AKfycbyc0VYhFOqkodzfkvNZtUHGO7rGOXL-ZHBbFh49ZEnkLWtJZcZ1ghMaiFB1QpO_Aq68cw/exec";

async function confirmed(response: Response) {
  const result = await response.json() as { success?: boolean };
  if (!response.ok || !result.success) throw new Error("The enquiry was not accepted.");
}

/** Names the website that brought the visitor here, when the browser tells it. It needs no cookies. */
function cameFrom() {
  try {
    const { hostname } = new URL(document.referrer);
    return hostname && hostname !== window.location.hostname ? ` (came from ${hostname})` : "";
  } catch { return ""; }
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
