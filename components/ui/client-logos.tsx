import Image from "next/image";
import { clients } from "@/content/client-proof";

export function ClientLogos() {
  return <div className="client-logo-row" role="group" aria-label="Selected Duotek Group clients" data-stagger>{clients.map((client) => <div className="client-logo" key={client.name}><Image src={client.src} alt={client.name} width={client.width} height={client.height} loading="lazy" /></div>)}</div>;
}
