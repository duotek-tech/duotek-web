import { pageMetadata } from "@/lib/seo/metadata";
import { ServiceOverview } from "@/components/services/service-overview";

export const metadata = pageMetadata({ title: "IT Support & Managed Services in Dubai", description: "IT AMC, enterprise networking, server installation and business email configuration for organizations in Dubai and across the UAE.", canonical: "/it-services/" });
export default function ItServicesPage() { return <ServiceOverview kind="it" />; }
