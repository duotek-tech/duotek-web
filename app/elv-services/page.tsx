import { pageMetadata } from "@/lib/seo/metadata";
import { ServiceOverview } from "@/components/services/service-overview";

export const metadata = pageMetadata({ title: "ELV, Security & Smart Building Systems in Dubai", description: "Structured cabling, network racks, telephony, CCTV, access control and smart automation for commercial spaces in Dubai and the UAE.", canonical: "/elv-services/" });
export default function ElvServicesPage() { return <ServiceOverview kind="elv" />; }
