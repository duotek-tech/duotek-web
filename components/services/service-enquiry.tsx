import { ArrowUpRight, Check } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { site, whatsappUrlFor } from "@/lib/site";

type EnquiryTopic = { practice: string; topic: string; enquiryName: string; enquiryDetails: string[] };

export function ServiceEnquiry({ service }: { service: EnquiryTopic }) {
  return <section className="contact-section section-pad" id="enquiry"><div className="wrap contact-layout">
    <div className="contact-copy">
      <span className="eyebrow eyebrow-copper">{service.practice} / Enquiry</span>
      <h2>Let’s talk about <em>{service.topic}.</em></h2>
      <p>Send us a few details and our Dubai team will review them and get back to you. It helps to include:</p>
      <ul className="check-list">{service.enquiryDetails.map((item) => <li key={item}><span><Check size={15} aria-hidden="true" /></span>{item}</li>)}</ul>
      <div className="contact-methods">
        <TrackedAnchor href={`tel:${site.phoneTel}`} event="phone_click"><span>Call the Dubai team</span><strong>{site.phone}</strong><ArrowUpRight size={16} aria-hidden="true" /></TrackedAnchor>
        <TrackedAnchor href={whatsappUrlFor(service.topic)} target="_blank" rel="noreferrer" event="whatsapp_click"><span>Chat on WhatsApp</span><strong>Message our team</strong><ArrowUpRight size={16} aria-hidden="true" /></TrackedAnchor>
      </div>
    </div>
    <div className="contact-form-card">
      <div className="form-card-head"><span className="micro-label">PROJECT ENQUIRY</span><span className="form-availability"><i /> Dubai and across the UAE</span></div>
      <EnquiryForm kind="survey" initialService={service.enquiryName} initialServiceCategory={service.practice} />
    </div>
  </div></section>;
}
