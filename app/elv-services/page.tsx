import { pageMetadata } from "@/lib/seo/metadata";
import { ServiceOverview } from "@/components/services/service-overview";

export const metadata = pageMetadata({ title: "ELV Company in Dubai for Commercial Spaces", description: "Cabling, racks, phones, CCTV, access control and automation, planned together for new fit-outs and existing sites. See what each ELV system involves.", canonical: "/elv-services/" });
export default function ElvServicesPage() { return <ServiceOverview kind="elv" />; }
