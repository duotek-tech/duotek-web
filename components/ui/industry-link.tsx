import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function IndustryServiceLink({ label }: { label: string }) {
  const routes: Record<string, string> = { "IT AMC": "/it-services/it-amc/", "IT networking": "/it-services/networking/", "Networking": "/it-services/networking/", "Business email": "/it-services/business-email/", "Enterprise Wi-Fi": "/it-services/networking/", "Structured cabling": "/elv-services/structured-cabling/", "IP telephony": "/elv-services/ip-telephony/", "CCTV": "/elv-services/cctv/", "Access control": "/elv-services/access-control/", "Smart automation": "/elv-services/smart-automation/" };
  return <Link href={routes[label] || "/services/"}>{label}<ArrowUpRight size={13} /></Link>;
}
