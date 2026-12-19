import { pageMetadata } from "@/lib/seo/metadata";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { site } from "@/lib/site";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";

export const metadata = pageMetadata({ title: "Contact | Dubai IT & ELV Projects", description: "Contact Duotek Group to discuss IT AMC, networking, structured cabling, ELV systems, software or a site assessment in Dubai and the UAE.", canonical: "/contact/" });

export default function ContactPage() { return <main>
  <PageHero label="Contact / Dubai & UAE" title="Start with the site and the systems." description="Share your project or support requirements with the Duotek Group team. A clear brief helps us understand the location, systems and next steps." image="/images/service-infrastructure-hero.webp" imageAlt="Commercial infrastructure environment in Dubai" breadcrumbs={[{ label: "Contact" }]} cta="Send an enquiry" ctaHref="#contact-form" />
  <section className="contact-section section-pad contact-page-section" id="contact-form"><div className="wrap contact-layout"><div className="contact-copy"><span className="eyebrow eyebrow-copper">DUOTEK GROUP / PROJECT DESK</span><h2>Talk through a project, <em>site survey or support need.</em></h2><p>{site.legalName} is based in Dubai and serves customers across the UAE, subject to project scope and location.</p><div className="contact-detail-list"><TrackedAnchor href={`tel:${site.phoneTel}`} event="phone_click"><Phone size={18} /><span><small>Telephone</small><strong>{site.phone}</strong></span><ArrowUpRight size={16} /></TrackedAnchor><TrackedAnchor href={`mailto:${site.salesEmail}`} event="email_click"><Mail size={18} /><span><small>Sales and proposals</small><strong>{site.salesEmail}</strong></span><ArrowUpRight size={16} /></TrackedAnchor><div><MapPin size={18} /><span><small>Office</small><strong>{site.address}</strong></span></div><TrackedAnchor href={site.social.whatsappUrl} target="_blank" rel="noreferrer" event="whatsapp_click"><span className="whatsapp-mark" aria-hidden="true">◔</span><span><small>WhatsApp</small><strong>Message Duotek Group</strong></span><ArrowUpRight size={16} /></TrackedAnchor></div></div><div className="contact-form-card"><div className="form-card-head"><span className="micro-label">PROJECT ENQUIRY / SITE SURVEY</span><span className="form-availability"><i /> Dubai & UAE</span></div><EnquiryForm kind="survey" /></div></div></section>
</main>; }
