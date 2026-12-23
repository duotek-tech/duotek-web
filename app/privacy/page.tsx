import { pageMetadata } from "@/lib/seo/metadata";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ title: "Privacy Notice", description: "What duotek.ae collects when you send an enquiry or job application, how optional Google Analytics works, and who to contact with a privacy request.", canonical: "/privacy/" });

const sections = [
  ["Information you submit", "When you contact Duotek Group or apply for a role, you may provide your name, company, email address, telephone number, project information and application details. The website uses Web3Forms to transmit the enquiry to the company. Do not include passwords, access credentials or sensitive personal information in a website form."],
  ["Website analytics", "Google Analytics 4 may be loaded after you choose to allow optional analytics using the privacy choice shown on the site. If you choose essential only, the website does not load the Google Analytics script. Your choice is stored in this browser using local storage and can be changed by clearing site data."],
  ["How information is used", "Information submitted in a form is used to respond to your enquiry, discuss the requested service, or consider a job application. Website analytics, when allowed, is used to understand website usage. Personal information from forms is not sent as analytics event data."],
  ["External services and links", "Form submissions are processed through Web3Forms. Analytics is provided by Google when enabled. The website also links to third-party services such as WhatsApp and software.duotek.ae. Those services have their own privacy practices and terms."],
  ["Retention and requests", "The website does not publish a fixed retention period. For questions about an enquiry or a request concerning personal information submitted to Duotek, contact info@duotek.ae and include enough context for the team to locate it."],
  ["Updates", "This notice may be updated when website functionality or information handling changes. Please review the page for the current version."],
];

export default function PrivacyPage() { return <main><PageHero label="Privacy / Website information" title="A clear note on website privacy." description="This notice describes the information submitted through Duotek Group's website and the optional analytics choice." image="/images/service-software-v2.webp" imageAlt="Digital systems and information environment" breadcrumbs={[{ label: "Privacy" }]} /><section className="legal-section section-pad"><article className="wrap legal-document"><p className="legal-meta">Website: duotek.ae <i /> Company: {site.legalName}</p>{sections.map(([title, text], index) => <section key={title}><h2>{String(index + 1).padStart(2, "0")} / {title}</h2><p>{text}</p></section>)}<section><h2>Contact</h2><p>For privacy questions, contact <a href={`mailto:${site.generalEmail}`}>{site.generalEmail}</a> or call <a href={`tel:${site.phoneTel}`}>{site.phone}</a>.</p></section><p className="legal-review-note">This website notice is a factual summary of current site behaviour. It is not legal advice and should be reviewed by Duotek’s legal adviser for completeness and applicable requirements.</p><Link className="text-link" href="/terms/">Read website terms</Link></article></section></main>; }
