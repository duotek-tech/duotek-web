import { pageMetadata } from "@/lib/seo/metadata";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { whyChooseDuotek, companyProfile } from "@/content/services";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ title: "About Duotek Group: Dubai IT & ELV Company Since 2015", absoluteTitle: true, description: "Meet the Dubai team behind Duotek Group. See what we do across IT, ELV and software, how we plan work around each site, and the principles we work by.", canonical: "/about/" });

export default function AboutPage() { return <main>
  <PageHero label="About Duotek Group / Dubai since 2015" title="Engineering dependable technology for the way businesses work." description={companyProfile.about} image="/images/hero-workspace-v2.webp" imageAlt="Technology and workplace infrastructure in Dubai" breadcrumbs={[{ label: "About" }]} cta="Talk to our team" />
  <section className="about-story section-pad"><div className="wrap about-story-grid"><SectionIntro label="01 / Company profile" title={<>One team across <em>connected disciplines.</em></>} copy={`${site.legalName} is the legal company behind the public-facing Duotek Group brand. Established in Dubai in 2015, the company provides IT, ELV and software solutions for businesses and connected properties.`} /><div className="about-profile"><div><span>PUBLIC BRAND</span><strong>Duotek Group</strong></div><div><span>LEGAL COMPANY</span><strong>{site.legalName}</strong></div><div><span>BASED IN</span><strong>Dubai, United Arab Emirates</strong></div><div><span>ESTABLISHED</span><strong>2015</strong></div></div></div></section>
  <section className="about-principles section-pad"><div className="wrap"><span className="eyebrow">02 / Mission &amp; vision</span><div className="mission-vision-grid"><article><h2>Our mission</h2><p>{companyProfile.mission}</p></article><article><h2>Our vision</h2><p>{companyProfile.vision}</p></article></div></div></section>
  <section className="about-approach section-pad"><div className="wrap about-approach-editorial"><SectionIntro label="03 / How we work" title={<>Technical decisions grounded in <em>the site.</em></>} copy="Duotek aligns user needs, existing systems, pathways, equipment and handover requirements before a project scope is agreed. The full delivery sequence is shown on the homepage." /><Link className="text-link" href="/#method">See the six-step delivery method <ArrowUpRight size={15} /></Link></div></section>
  <section className="credibility-section section-pad"><div className="wrap credibility-layout"><div><SectionIntro label="04 / Working principles" title={<>Make the installed work <em>understandable.</em></>} copy="Duotek's published approach emphasizes coordinated delivery, clean installation, documented systems and support matched to the customer environment." /></div><ul className="credibility-list">{whyChooseDuotek.map((item, index) => <li key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ul></div></section>
  <section className="about-image-section"><Image src="/images/industry-office.webp" alt="Illustrative connected office environment" width={1600} height={900} loading="lazy" /><div><span className="eyebrow eyebrow-copper">Duotek Group / IT · ELV · Software</span><h2>Connected infrastructure, considered as a whole.</h2><Link className="button button-copper" href="/services/">Explore our services <ArrowUpRight size={16} /></Link></div></section>
</main>; }
