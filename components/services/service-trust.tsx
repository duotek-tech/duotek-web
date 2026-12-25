import { ClientLogos } from "@/components/ui/client-logos";
import { googleRating } from "@/content/client-proof";
import type { GoogleRating } from "@/content/client-proof";
import { site } from "@/lib/site";

function GoogleRatingLine({ value }: { value: GoogleRating | null }) {
  if (!value) return null;
  return <p className="service-trust-fact"><strong>{value.rating.toFixed(1)} out of 5</strong> on Google, from {value.reviewCount} reviews</p>;
}

export function ServiceTrust() {
  return <section className="clients-section service-trust"><div className="wrap"><div className="clients-layout service-trust-layout">
    <div>
      <span className="eyebrow">Client relationships</span>
      <h2>Why clients work with <em>Duotek</em></h2>
      <p className="service-trust-fact"><strong>Established in Dubai in {site.founded}</strong></p>
      <GoogleRatingLine value={googleRating} />
    </div>
    <ClientLogos />
  </div></div></section>;
}
