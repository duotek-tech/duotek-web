import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { insights } from "@/content/insights";

export const metadata = pageMetadata({ title: "IT, Cabling and 3CX Guides for UAE Businesses", description: "Practical guides to read before you ask for quotes: what an IT AMC should cover, Cat6 or Cat6A, planning a network rack, and choosing a 3CX partner.", canonical: "/insights/" });

export default function InsightsPage() { return <main>
  <PageHero label="Insights / Engineering notes" title="Practical guides for infrastructure decisions." description="Clear, useful information for UAE businesses planning IT support, structured cabling and network infrastructure." image="/images/service-cabling.webp" imageAlt="Organized cabling as an infrastructure planning subject" breadcrumbs={[{ label: "Insights" }]} cta="Discuss a project" />
  <section className="insights-index section-pad"><div className="wrap"><SectionIntro label="01 / Field notes" title={<>Useful context before <em>you scope the work.</em></>} copy="These guides explain general infrastructure considerations. The right scope for a particular site depends on its requirements and conditions." /><div className="insights-index-list" data-stagger>{insights.map((item, index) => <article key={item.slug}><span className="eyebrow">{item.category} <i /> {item.readTime}</span><strong>0{index + 1}</strong><div><h2><Link href={`/insights/${item.slug}/`}>{item.title}</Link></h2><p>{item.description}</p><Link className="text-link" href={`/insights/${item.slug}/`}>{item.linkLabel ?? "Read the guide"} <ArrowUpRight size={15} /></Link></div><ArrowUpRight size={18} /></article>)}</div></div></section>
</main>; }
