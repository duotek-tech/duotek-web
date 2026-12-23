import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceCatalog } from "@/components/services/service-catalog";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { FaqList } from "@/components/ui/faq-list";

const itFaqs = [
  { question: "What does IT support include?", answer: "A project scope can include user and device troubleshooting, preventive checks, business networking, servers and business email configuration. The specific coverage depends on the customer's systems and agreed support arrangement." },
  { question: "Can Duotek support an existing office network?", answer: "Yes. Duotek can review an existing network, discuss coverage or connectivity issues, and plan support or improvements around the current environment." },
  { question: "Can Microsoft 365 or Google Workspace be configured?", answer: "Duotek supports business email configuration for Microsoft 365 and Google Workspace, including custom domains and supported DNS authentication records." },
];
const elvFaqs = [
  { question: "What are ELV systems in a commercial building?", answer: "ELV systems commonly include structured cabling, network racks, IP telephony, CCTV surveillance, access control and building automation. The exact systems in a project depend on its design and requirements." },
  { question: "Can ELV systems be coordinated with IT networking?", answer: "Yes. Network capacity, pathways, power, segregation and equipment locations can be reviewed alongside compatible ELV requirements during planning." },
  { question: "Does Duotek work on new fit-outs and existing sites?", answer: "Duotek's published service scope includes new office fit-outs and commercial building work, as well as inspection and rectification of existing infrastructure where appropriate." },
];

export function ServiceOverview({ kind }: { kind: "it" | "elv" }) {
  const isIt = kind === "it";
  const headline = isIt ? "Dependable business IT services in Dubai." : "ELV systems for connected commercial spaces.";
  const intro = isIt ? "IT AMC support, networks, server infrastructure and corporate email for businesses that need their everyday technology to stay understandable and supportable." : "Structured cabling, racks, telephony, CCTV, access control and smart automation, coordinated with the physical environment they serve.";
  const image = isIt ? "/images/service-amc-v2.webp" : "/images/service-cabling.webp";
  const alt = isIt ? "Enterprise server and network infrastructure in a Dubai office" : "Organized Cat6 structured cabling and network rack";
  const practices: Array<{ title: string; text: string; image: string; href: string }> = isIt ? [
    { title: "Preventive IT support", text: "Define the covered users, devices, support tasks and maintenance routine for an IT AMC.", image: "/images/service-amc.webp", href: "/it-services/it-amc/" },
    { title: "Business networking", text: "Plan LAN, WAN, Wi-Fi, switches, segmentation and secure site connectivity.", image: "/images/industry-logistics.webp", href: "/it-services/networking/" },
    { title: "Servers and business email", text: "Configure server infrastructure and cloud email around the needs of the organization.", image: "/images/service-cloud.webp", href: "/it-services/server-installation/" },
  ] : [
    { title: "Physical pathways and racks", text: "Install and organize the cable routes, outlets, patch panels and network cabinets.", image: "/images/service-cabling.webp", href: "/elv-services/structured-cabling/" },
    { title: "Communications and security", text: "Coordinate compatible IP telephony, 3CX, CCTV and controlled-entry systems.", image: "/images/service-security-v2.webp", href: "/elv-services/cctv/" },
    { title: "Controls for connected spaces", text: "Bring selected lighting, climate and supported controls together around how a space operates.", image: "/images/service-automation-v2.webp", href: "/elv-services/smart-automation/" },
  ];

  return <main>
    <PageHero label={isIt ? "IT Services / Dubai and across the UAE" : "ELV Systems / Dubai and across the UAE"} title={headline} description={intro} image={image} imageAlt={alt} breadcrumbs={[{ label: "Services", href: "/services/" }, { label: isIt ? "IT Services" : "ELV Systems" }]} cta={isIt ? "Request IT support" : "Plan an ELV project"} />
    <section className="overview-intro section-pad"><div className="wrap overview-intro-grid"><SectionIntro label={isIt ? "01 / Managed IT infrastructure" : "01 / Electronic low-voltage systems"} title={isIt ? <>Technology support shaped around <em>the business.</em></> : <>The physical systems that help a <em>building work.</em></>} copy={isIt ? "Duotek Group supports business IT across the device, network, server and email layers. The starting point is understanding what is already in place and what the team needs to rely on." : "ELV infrastructure sits alongside the building and its IT network. Planning cable routes, equipment locations and system handovers together supports clearer installation and ongoing maintenance."} /><div className="overview-callout"><span className="micro-label">{isIt ? "IT OPERATIONS" : "CONNECTED ENVIRONMENTS"}</span><p>{isIt ? "Preventive checks, support requests, network changes and account configuration can be discussed within the agreed service scope." : "Pathways, rack capacity, network connectivity, security coverage and room controls should be considered with site conditions in view."}</p><div><Check size={15} /> Dubai-based / Serving UAE businesses</div></div></div></section>
    <section className="overview-capabilities section-pad"><div className="wrap"><div className="services-section-head"><SectionIntro label="02 / Capabilities" title={isIt ? <>Support the systems behind <em>everyday work.</em></> : <>Connect the parts of a <em>commercial environment.</em></>} /><Link className="text-link" href="/contact/">Discuss the site <ArrowUpRight size={15} /></Link></div><div className="capability-editorial">{practices.map((item, index) => <article className={`capability-row capability-${index + 1}`} data-reveal key={item.title}><Link className="capability-image" href={item.href} aria-label={`Explore ${item.title}`}><Image src={item.image} alt="" width={1000} height={680} loading="lazy" /></Link><div><span className="eyebrow">0{index + 1} / {isIt ? "IT" : "ELV"} capability</span><h2>{item.title}</h2><p>{item.text}</p><Link className="text-link" href={item.href}>Explore capability <ArrowUpRight size={15} /></Link></div></article>)}</div></div></section>
    <section className="services-section section-pad"><div className="wrap"><SectionIntro label="03 / Dedicated service pages" title={isIt ? <>Four IT service lines.<br /><em>One support context.</em></> : <>Seven ELV disciplines.<br /><em>Planned for the site.</em></>} copy={isIt ? "Choose a service to review its scope, deliverables and common business requirements." : "Explore the individual infrastructure, security, communications and automation services."} /><ServiceCatalog initialFilter={isIt ? "it" : "elv"} /></div></section>
    <section className="faq-section section-pad"><div className="wrap faq-layout"><SectionIntro label="04 / Frequently asked" title={<>Plan with the <em>right details.</em></>} /><FaqList items={isIt ? itFaqs : elvFaqs} /></div></section>
    <section className="simple-cta section-pad"><div className="wrap simple-cta-inner"><div><span className="eyebrow">{isIt ? "IT services / Project support" : "ELV systems / Project planning"}</span><h2>{isIt ? "Let’s understand your IT environment." : "Let’s review the site and system scope."}</h2></div><Link className="button button-copper" href="/contact/">Request a conversation <ArrowUpRight size={16} /></Link></div></section>
  </main>;
}
