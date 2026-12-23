import { pageMetadata } from "@/lib/seo/metadata";
import { ServiceOverview } from "@/components/services/service-overview";

export const metadata = pageMetadata({ title: "Business IT Services and Support in Dubai", description: "Everyday IT support, office networks, servers and Microsoft 365 or Google Workspace email for Dubai businesses. See what each service covers.", canonical: "/it-services/" });
export default function ItServicesPage() { return <ServiceOverview kind="it" />; }
