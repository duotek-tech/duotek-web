import { pageMetadata } from "@/lib/seo/metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { industries, site } from "@/lib/site";
import { IndustryServiceLink } from "@/components/ui/industry-link";

export const metadata = pageMetadata({ title: "IT and ELV Systems by Industry in the UAE", description: "See which network, security and phone systems to consider for offices, healthcare, warehouses, retail, hospitality and commercial buildings before you plan.", canonical: "/industries/" });

export default function IndustriesPage() { return <main>
  <PageHero label="Industry applications / UAE" title="Built around how each environment works." description="Technology requirements change with the people, spaces and operations a system supports. Duotek Group works with businesses and connected properties across Dubai and across the UAE." image="/images/industry-commercial-building.webp" imageAlt="Commercial building interior with infrastructure planning context" breadcrumbs={[{ label: "Industries" }]} />
  <section className="industry-directory section-pad"><div className="wrap"><SectionIntro label="01 / Environments" title={<>One discipline.<br /><em>Different operating needs.</em></>} copy="These are common environments and example system considerations, not a record of specific completed projects." /><div className="industry-directory-list" data-stagger>{industries.map((item, index) => <article key={item.slug}><span className="industry-index">0{index + 1}</span><div className="directory-image"><Image src={item.image} alt={`${item.name} illustrative environment`} width={1000} height={680} loading="lazy" /></div><div className="directory-copy"><span className="eyebrow">UAE / {item.slug.replaceAll("-", " ")}</span><h2>{item.name}</h2><p>{item.text}</p><div className="industry-tags">{item.solutions.map((service) => <IndustryServiceLink key={service} label={service} />)}</div><Link className="text-link" href="/contact/">Discuss a site in {item.name.toLowerCase()} <ArrowUpRight size={15} /></Link></div></article>)}</div></div></section>
  <section className="method-section section-pad"><div className="wrap"><SectionIntro dark label="02 / Scoping a project" title={<>Start with the <em>operating context.</em></>} copy="Site assessment helps clarify the space, pathways, connectivity, security requirements and support expectations before a project scope is agreed." /><div className="overview-process"><div><span>01</span><h3>Understand the facility</h3><p>Location, layout, users, workflows and existing systems.</p></div><div><span>02</span><h3>Map the requirements</h3><p>Connectivity, communications, security and controls.</p></div><div><span>03</span><h3>Plan for handover</h3><p>Verification, documentation and ongoing support needs.</p></div></div></div></section>
  <section className="simple-cta section-pad"><div className="wrap simple-cta-inner"><div><span className="eyebrow">Duotek Group / Dubai and across the UAE</span><h2>Let’s discuss what your facility needs.</h2></div><Link className="button button-copper" href="/contact/">Request a site conversation <ArrowUpRight size={16} /></Link></div></section>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "Industries served by Duotek Group", url: `${site.url}/industries/` }) }} />
</main>; }
