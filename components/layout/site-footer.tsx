import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/content/service-pages";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { PrivacySettingsButton } from "@/components/analytics/privacy-settings-button";
import { FacebookMark, InstagramMark, LinkedInMark, WhatsAppMark } from "@/components/ui/brand-icons";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <div className="footer-brand"><Link href="/" aria-label="Duotek Group home"><Image src="/images/duotek-logo-light.webp" width={300} height={102} alt="Duotek Group" /></Link><p>{site.legalName} designs, installs and supports connected business infrastructure in Dubai and across the UAE.</p><TrackedAnchor className="footer-call" href={`tel:${site.phoneTel}`} event="phone_click"><Phone size={16} /> {site.phone}</TrackedAnchor><TrackedAnchor className="footer-email" href={`mailto:${site.salesEmail}`} event="email_click"><Mail size={16} /> {site.salesEmail}</TrackedAnchor><p className="footer-address"><MapPin size={15} /> {site.address}</p><nav className="footer-socials" aria-label="Duotek Group social media"><TrackedAnchor href={site.social.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Duotek Group on WhatsApp" event="whatsapp_click"><WhatsAppMark /></TrackedAnchor><a href={site.social.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="Duotek Group on LinkedIn"><LinkedInMark /></a><a href={site.social.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Duotek Group on Instagram"><InstagramMark /></a><a href={site.social.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Duotek Group on Facebook"><FacebookMark /></a></nav></div>
      <div className="footer-column"><h2>IT Services</h2>{services.filter((item) => item.practice === "IT Services").map((item) => <Link key={item.code} href={item.path}>{item.title.replace(" – Annual Maintenance Contract", "")}</Link>)}</div>
      <div className="footer-column"><h2>ELV Systems</h2>{services.filter((item) => item.practice === "ELV Systems").map((item) => <Link key={item.code} href={item.path}>{item.title.replace(" Solutions", "")}</Link>)}</div>
      <div className="footer-column"><h2>Duotek Group</h2><Link href="/services/">Services</Link><Link href="/industries/">Industries</Link><Link href="/software/">Software engineering</Link><Link href="/about/">About us</Link><Link href="/insights/">Insights</Link><Link href="/careers/">Careers</Link><Link href="/contact/">Contact</Link><TrackedAnchor href={site.softwareUrl} target="_blank" rel="noreferrer" event="software_outbound_click">Duotek Software: apps and websites <ArrowUpRight size={13} /></TrackedAnchor></div>
    </div>
    <div className="footer-bottom wrap"><p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p><div><Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link><PrivacySettingsButton /><span>Dubai, United Arab Emirates</span></div></div>
  </footer>;
}
