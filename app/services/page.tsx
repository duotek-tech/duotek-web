import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { ServiceCatalog } from "@/components/services/service-catalog";
import { ConsultationButton } from "@/components/ui/cta-link";

export const metadata = pageMetadata({ title: "IT and ELV Services for Businesses in Dubai", description: "Compare 11 IT and ELV services for offices and commercial sites, from IT support and networking to cabling, CCTV and access control, and see what each covers.", canonical: "/services/" });

export default function ServicesPage() {
  return <main>
    <PageHero label="Technology services / Dubai and across the UAE" title="IT and ELV systems, planned as one." description="Duotek Group supports business technology from the network and server room to security, communications and smart building controls." image="/images/service-infrastructure-hero.webp" imageAlt="Enterprise infrastructure in a commercial building" breadcrumbs={[{ label: "Services" }]} />
    <section className="services-section section-pad"><div className="wrap"><SectionIntro label="01 / Service catalogue" title={<>Eleven core services.<br /><em>Clear scope, direct links.</em></>} copy="Select a discipline to explore its capabilities, common requirements and dedicated service page." /><ServiceCatalog /></div></section>
    <section className="service-industries section-pad"><div className="wrap service-feature-row"><div><SectionIntro label="02 / Applications" title={<>Consider the <em>whole site.</em></>} copy="Office fit-outs, healthcare facilities, warehouses, retail and hospitality spaces have different operational requirements. Duotek coordinates relevant infrastructure around the environment." /><ul className="simple-link-list"><li><Link href="/industries/">Industry applications <ArrowUpRight size={15} /></Link></li><li><Link href="/it-services/">IT services overview <ArrowUpRight size={15} /></Link></li><li><Link href="/elv-services/">ELV systems overview <ArrowUpRight size={15} /></Link></li><li><Link href="/#method">Six-step delivery method <ArrowUpRight size={15} /></Link></li></ul></div><Image src="/images/industry-commercial-building.webp" alt="Commercial building interior prepared for connected building systems" width={1280} height={720} loading="lazy" /></div></section>
    <section className="simple-cta section-pad"><div className="wrap simple-cta-inner"><div><span className="eyebrow">Next step / Project scope</span><h2>Let’s plan around the <em>site and the work.</em></h2></div><ConsultationButton /></div></section>
  </main>;
}
