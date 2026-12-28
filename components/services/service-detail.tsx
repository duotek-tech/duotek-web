import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SectionIntro } from "@/components/ui/section-intro";
import { ConsultationButton } from "@/components/ui/cta-link";
import { CarePlans } from "@/components/services/care-plans";
import { ServiceEnquiry } from "@/components/services/service-enquiry";
import { ServiceGuide } from "@/components/services/service-guide";
import { ServiceTrust } from "@/components/services/service-trust";
import { site } from "@/lib/site";
import { carePlanGroups } from "@/content/care-plans";
import { serviceGuides } from "@/content/service-guides";
import { services } from "@/content/service-pages";
import type { ServicePage } from "@/content/service-pages";

export function ServiceDetail({ service }: { service: ServicePage }) {
  const related = services.filter((item) => item.code !== service.code && (item.practice === service.practice || item.code === "K" || item.code === "B")).slice(0, 3);
  const faq = service.faqs;
  const priceLink = carePlanGroups[service.code] ? { href: "#plans", text: "See plans and prices" } : serviceGuides[service.code]?.some((block) => block.kind === "price") ? { href: "#price", text: "See the price" } : null;
  const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: service.title, serviceType: service.category, description: service.description, provider: { "@type": "LocalBusiness", "@id": `${site.url}/#organization`, name: site.publicName, legalName: site.legalName, url: `${site.url}/` }, areaServed: [{ "@type": "City", name: "Dubai" }, { "@type": "Country", name: "United Arab Emirates" }], url: `${site.url}${service.path}` };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) };

  return <main>
    <section className="service-detail-hero"><div className="wrap service-detail-grid"><div className="service-detail-copy"><Breadcrumbs items={[{ label: service.practice === "IT Services" ? "IT Services" : "ELV Systems", href: service.practice === "IT Services" ? "/it-services/" : "/elv-services/" }, { label: service.title }]} /><span className="eyebrow eyebrow-copper">{service.heroLabel}</span><h1>{service.title}</h1><p>{service.description}</p><div className="hero-actions"><ConsultationButton service={service.enquiryName} serviceCategory={service.practice} />{priceLink ? <a className="button button-outline-light" href={priceLink.href}>{priceLink.text} <ArrowDown size={15} /></a> : <Link className="button button-outline-light" href="/services/">All services <ArrowUpRight size={15} /></Link>}</div><span className="service-code-large">{service.code}<small>DUOTEK / SERVICE</small></span></div><div className="service-detail-image" data-image-reveal><Image src={service.image} alt={service.alt} width={1200} height={900} priority fetchPriority="high" sizes="(max-width: 800px) 100vw, 52vw" /><span>{service.category.toUpperCase()} <i /> {service.code} / 11</span></div></div></section>
    <section className="service-detail-intro section-pad"><div className="wrap service-intro-layout"><SectionIntro label="01 / The service" title={<>How we help with <em>{service.topic}.</em></>} copy={service.intro} /><div className="service-benefit"><span className="micro-label">BUSINESS VALUE</span><p>{service.benefit}</p></div></div></section>
    <section className="service-detail-scope section-pad"><div className="wrap scope-layout"><div><SectionIntro label="02 / Common requirements" title={<>Common reasons to <em>get in touch.</em></>} /><ul className="check-list">{service.needs.map((need) => <li key={need}><span><Check size={15} /></span>{need}</li>)}</ul></div><div className="scope-deliverables"><span className="eyebrow">Typical scope / confirmed per project</span><h2>What the work can include.</h2><ul>{service.items.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul></div></div></section>
    <section className="service-detail-output section-pad"><div className="wrap output-grid"><div><span className="eyebrow">03 / Deliverables</span><h2>What you <em>receive.</em></h2><p>Duotek’s published delivery process includes testing and handover documentation. The exact records are shaped around the installed system and the agreed project scope.</p><ul className="check-list">{service.deliverables.map((item) => <li key={item}><span><Check size={15} /></span>{item}</li>)}</ul></div><div className="output-image"><Image src={service.secondaryImage} alt={service.secondaryAlt} width={1000} height={750} loading="lazy" sizes="(max-width: 800px) 100vw, 46vw" /></div></div></section>
    <CarePlans serviceCode={service.code} />
    <ServiceGuide code={service.code} />
    <section className="related-section section-pad"><div className="wrap"><SectionIntro label="04 / Related services" title={<>Connected work, <em>when needed.</em></>} /><div className="related-links">{related.map((item) => <Link href={item.path} key={item.code}><span>{item.practice} / {item.code}</span><strong>{item.title}</strong><ArrowUpRight size={17} /></Link>)}</div>{service.code === "B" && <div className="service-reading"><span className="eyebrow">Structured cabling / Further reading</span><Link href="/insights/cat6-vs-cat6a-structured-cabling/">Cat6 or Cat6A: choosing structured cabling for a business fit-out <ArrowUpRight size={14} /></Link><Link href="/insights/planning-a-maintainable-network-rack/">Planning a network rack that remains maintainable <ArrowUpRight size={14} /></Link></div>}{["A", "I", "K"].includes(service.code) && <div className="service-reading"><span className="eyebrow">IT AMC / Further reading</span><Link href="/insights/it-amc-scope-for-dubai-businesses/">What to define in an IT Annual Maintenance Contract <ArrowUpRight size={14} /></Link></div>}{service.code === "E" && <div className="service-reading"><span className="eyebrow">3CX / Further reading</span><Link href="/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/">Benefits of 3CX IP PBX for businesses in Dubai <ArrowUpRight size={14} /></Link><Link href="/insights/choosing-a-3cx-implementation-partner-in-dubai/">Choosing a 3CX implementation partner in Dubai <ArrowUpRight size={14} /></Link></div>}</div></section>
    <ServiceTrust />
    <section className="faq-section section-pad"><div className="wrap faq-layout"><SectionIntro label="05 / Service questions" title={<>Questions about <em>{service.topic}.</em></>} /><div className="faq-list">{faq.map((item) => <details className="faq-item" key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><div className="faq-answer"><p>{item.answer}</p></div></details>)}</div></div></section>
    <ServiceEnquiry service={service} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
  </main>;
}
