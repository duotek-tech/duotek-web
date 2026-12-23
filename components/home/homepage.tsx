import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { digitalSolutionsPractice } from "@/content/services";
import { insights } from "@/content/insights";
import { site, companyDescription, processSteps } from "@/lib/site";
import { SectionIntro } from "@/components/ui/section-intro";
import { IndustryExplorer } from "@/components/home/industry-explorer";
import { FaqList } from "@/components/ui/faq-list";
import { ConsultationButton } from "@/components/ui/cta-link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";

const clients = [
  { name: "Aegon Shipping LLC", src: "/images/clients/client-aegon-shipping.png", width: 280, height: 115 },
  { name: "Regale Innovation Polyclinic", src: "/images/clients/client-regale-polyclinic.png", width: 210, height: 120 },
  { name: "Don Padel Sports Academy", src: "/images/clients/client-don-padel-transparent.png", width: 170, height: 170 },
  { name: "Prompt Interiors", src: "/images/clients/client-prompt-interiors.png", width: 270, height: 120 },
];

export function Homepage() {
  return <>
    <main>
      <section className="home-hero">
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-copper hero-kicker">IT & ELV infrastructure solutions in Dubai, UAE</span>
            <h1><span>Engineering the</span><span>connections that</span><em>power your business.</em></h1>
            <p>{companyDescription}</p>
            <div className="hero-actions"><ConsultationButton location="home_hero" /><Link className="button button-outline-light" href="/services/">Explore our services <ArrowDown size={15} /></Link></div>
            <div className="hero-proof"><span><b>Since 2015</b><small>Dubai-based team</small></span><span><b>IT · ELV · Software</b><small>Connected expertise</small></span><span><b>Built around your site</b><small>Scope-led delivery</small></span></div>
          </div>
          <div className="hero-visual" data-image-reveal>
            <Image src="/images/hero-workspace-v2.webp" alt="Technology workspace with enterprise network racks overlooking Dubai" width={900} height={1200} priority sizes="(max-width: 800px) 100vw, 47vw" />
            <div className="hero-visual-shade" />
            <span className="hero-photo-caption">01 <i /> CONNECTED WORKPLACES / UAE</span>
            <div className="hero-visual-mark" aria-hidden="true"><span>DUO</span><span>TEK</span><i /></div>
          </div>
          <div className="hero-edge-note" aria-hidden="true">25° 17′ N <span /> 55° 22′ E</div>
        </div>
        <a className="hero-scroll" href="#challenge"><span>Scroll to explore</span><ArrowDown size={14} /></a>
        <svg className="hero-trace" viewBox="0 0 520 120" fill="none" aria-hidden="true"><path d="M0 91h141l38-38h99l36 36h90l42-42h74" stroke="currentColor" strokeWidth="1"/><circle cx="141" cy="91" r="3" fill="currentColor"/><circle cx="278" cy="53" r="3" fill="currentColor"/><circle cx="446" cy="47" r="3" fill="currentColor"/></svg>
      </section>

      <section className="challenge-section section-pad" id="challenge">
        <div className="wrap challenge-grid">
          <div className="challenge-heading"><span className="eyebrow">01 / The business challenge</span><h2>Reliable operations begin <em>beneath the surface.</em></h2><p>When the systems behind a business are difficult to maintain, small issues can interrupt the work that depends on them.</p><div className="challenge-image" data-image-reveal><Image src="/images/service-cabling.webp" alt="An organized network cabinet with clearly routed structured cabling" width={1536} height={1024} sizes="(max-width: 800px) 100vw, 40vw" /><span>INFRASTRUCTURE / THE LAYER YOU DEPEND ON</span></div></div>
          <div className="challenge-list" data-stagger>{[
            ["01", "Unreliable connectivity", "Dead Wi-Fi zones and congested uplinks can interrupt workflows and voice calls."],
            ["02", "Disorganized cabling", "Unlabeled patch panels and unclear port changes add friction to routine maintenance."],
            ["03", "Fragmented systems", "Networking, security and communications planned in isolation can be harder to support."],
            ["04", "Disconnected vendors", "When ownership is unclear, coordination and accountability can slow resolution."],
          ].map(([n, title, copy]) => <article className="challenge-item" key={n}><span className="challenge-number">{n}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={17} aria-hidden="true" /></article>)}</div>
          <div className="challenge-rule" aria-hidden="true"><span /></div>
        </div>
      </section>

      <section className="partner-section section-pad">
        <div className="wrap"><div className="partner-head"><SectionIntro label="02 / One connected partner" title={<>Physical infrastructure, managed IT <em>and custom software</em> under one roof.</>} copy="Duotek Group brings the layers together—from the cable pathway and network edge to the software that supports how people work." /><Link className="text-link" href="/about/">Meet Duotek Group <ArrowUpRight size={15} /></Link></div>
          <div className="practice-composition">
            <Link className="practice-panel practice-primary" href="/it-services/"><span className="eyebrow">Practice 01 / Managed IT</span><div><h3>Managed IT infrastructure</h3><p>IT AMC, enterprise networking, servers and Microsoft 365 / Google Workspace support.</p><span className="practice-cta">Explore IT services <ArrowUpRight size={15} /></span></div><Image src="/images/service-amc-v2.webp" alt="Enterprise server racks in a managed business infrastructure room" width={1000} height={720} sizes="(max-width: 800px) 100vw, 45vw" /></Link>
            <Link className="practice-panel practice-elv" href="/elv-services/"><span className="eyebrow">Practice 02 / ELV systems</span><div><h3>ELV & physical infrastructure</h3><p>Cat6/6A cabling, network racks, 3CX telephony, CCTV, access control and smart automation.</p><span className="practice-cta">Explore ELV systems <ArrowUpRight size={15} /></span></div><div className="practice-blueprint" aria-hidden="true"><svg viewBox="0 0 340 220" fill="none"><path d="M15 178h97V64h95v75h118M59 179V31h48v34m-48 0h48m0 49h95m-47-75V14h99v125h71M207 14v50m49-50v50m-49 0h49M155 139v40m101-40v40" stroke="currentColor" strokeWidth="1"/><circle cx="112" cy="64" r="4" fill="currentColor"/><circle cx="207" cy="139" r="4" fill="currentColor"/><circle cx="325" cy="139" r="4" fill="currentColor"/></svg></div></Link>
            <Link className="practice-panel practice-software" href="/software/"><span className="eyebrow">Practice 03 / Digital engineering</span><div><h3>Custom software engineering</h3><p>Web platforms, mobile apps, cloud applications and integrations designed around operational requirements.</p><span className="practice-cta">Explore software <ArrowUpRight size={15} /></span></div><Image src="/images/service-software-v2.webp" alt="Digital engineering workstations in a modern Dubai office" width={1280} height={720} sizes="(max-width: 800px) 100vw, 35vw" /></Link>
          </div>
        </div>
      </section>

      <section className="service-bridge section-pad" id="systems">
        <div className="wrap service-bridge-inner"><div><span className="eyebrow">03 / Specialist services</span><h2>Explore the systems behind <em>everyday business.</em></h2><p>Browse eleven dedicated IT and ELV pages for service scope, deliverables and project requirements.</p></div><Link className="button button-ink" href="/services/">Browse all services <ArrowUpRight size={16} /></Link></div>
      </section>

      <section className="industries-section section-pad" id="industries">
        <div className="wrap"><div className="industry-head"><SectionIntro label="04 / Industry applications" title={<>Engineered for how each <em>UAE facility operates.</em></>} copy="Different environments bring different priorities. Explore the systems that support everyday operations across the places Duotek serves." /><Link className="text-link" href="/industries/">Explore industries <ArrowUpRight size={15} /></Link></div><IndustryExplorer /></div>
      </section>

      <section className="method-section section-pad" id="method">
        <div className="wrap"><div className="method-top"><SectionIntro dark label="05 / Six-step delivery" title={<>From site survey to <em>ongoing support.</em></>} copy="A clear project sequence helps customers understand the work, the handover and what happens after installation." /><span className="method-stamp"><b>DUOTEK</b><small>ENGINEERING<br />SEQUENCE · 01—06</small></span></div>
          <div className="method-line" data-process-line aria-hidden="true" />
          <ol className="method-steps" data-stagger>{processSteps.map((step) => <li key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="credibility-section section-pad">
        <div className="wrap credibility-layout home-credibility-layout"><div><SectionIntro label="06 / A considered partner" title={<>Accountable engineering, built to <em>stay maintainable.</em></>} copy="Duotek Group has served UAE businesses since 2015, with integrated IT and ELV delivery, documented handovers and support that considers the installed environment." /><div className="credibility-facts"><div><strong>2015</strong><span>Established in Dubai</span></div><div><strong>IT + ELV</strong><span>Coordinated delivery</span></div><div><strong>Site-led</strong><span>Scope shaped around the project</span></div></div><Link className="text-link" href="/about/">Read Duotek’s working principles <ArrowUpRight size={15} /></Link></div></div>
      </section>

      <section className="clients-section section-pad">
        <div className="wrap clients-layout"><div><span className="eyebrow">07 / Client relationships</span><h2>Trusted business <em>relationships.</em></h2><p>Duotek works with organizations across different sectors. The names shown are existing client relationships from the company’s published materials.</p></div><div className="client-logo-row" role="group" aria-label="Selected Duotek Group clients" data-stagger>{clients.map((client) => <div className="client-logo" key={client.name}><Image src={client.src} alt={client.name} width={client.width} height={client.height} loading="lazy" /></div>)}</div></div>
      </section>

      <section className="software-section section-pad" id="software">
        <div className="wrap software-layout"><div className="software-copy"><span className="eyebrow">08 / Software engineering</span><h2>Connecting building systems with <em>custom software.</em></h2><p>{digitalSolutionsPractice[0].shortDesc}</p><ul>{digitalSolutionsPractice[0].capabilities.map((item) => <li key={item.title}><span>{item.title}</span><small>{item.desc}</small></li>)}</ul><div className="hero-actions"><Link className="button button-ink" href="/software/">Explore software engineering <ArrowUpRight size={15} /></Link><TrackedAnchor className="text-link" href={site.softwareUrl} target="_blank" rel="noreferrer" event="software_outbound_click">Visit software.duotek.ae <MoveUpRight size={15} /></TrackedAnchor></div></div><div className="software-image" data-image-reveal><Image src="/images/service-software-v2.webp" alt="Digital engineering team working with software interfaces in a Dubai workplace" width={1280} height={720} loading="lazy" sizes="(max-width: 800px) 100vw, 53vw" /><span className="software-image-note">DIGITAL SYSTEMS / BUILT AROUND YOUR OPERATION</span></div></div>
      </section>

      <section className="insights-section section-pad" id="insights">
        <div className="wrap"><div className="insights-head"><SectionIntro label="09 / Insights" title={<>Practical guides for <em>UAE infrastructure buyers.</em></>} copy="Clear explanations to help businesses scope, compare and maintain the systems they rely on." /><Link className="text-link" href="/insights/">All insights <ArrowUpRight size={15} /></Link></div><div className="insight-grid" data-stagger>{insights.map((article, index) => <article className={`insight-teaser insight-${index + 1}`} key={article.slug}><span className="eyebrow">{article.category} <i /> {article.readTime}</span><h3><Link href={`/insights/${article.slug}/`}>{article.title}</Link></h3><p>{article.description}</p><Link className="text-link" href={`/insights/${article.slug}/`}>Read the guide <ArrowUpRight size={15} /></Link></article>)}</div></div>
      </section>

      <section className="faq-section section-pad" id="faq">
        <div className="wrap faq-layout"><SectionIntro label="10 / Common questions" title={<>Clear answers for <em>project stakeholders.</em></>} copy="A starting point for businesses planning IT, ELV and connected-building work in Dubai and across the UAE." /><FaqList /></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="wrap contact-layout"><div className="contact-copy"><span className="eyebrow eyebrow-copper">11 / Your next connection</span><h2>Let’s engineer your <em>next connection.</em></h2><p>Share what you are planning, where the work is located and which systems are involved. The Duotek Group team will review your request.</p><div className="contact-methods"><TrackedAnchor href={`tel:${site.phoneTel}`} event="phone_click"><span>Call the Dubai team</span><strong>{site.phone}</strong><ArrowUpRight size={16} /></TrackedAnchor><TrackedAnchor href={site.social.whatsappUrl} target="_blank" rel="noreferrer" event="whatsapp_click"><span>Chat on WhatsApp</span><strong>Message our team</strong><ArrowUpRight size={16} /></TrackedAnchor></div></div><div className="contact-form-card"><div className="form-card-head"><span className="micro-label">PROJECT ENQUIRY / DUBAI AND ACROSS THE UAE</span><span className="form-availability"><i /> Taking project enquiries</span></div><EnquiryForm kind="survey" /></div></div>
      </section>
    </main>
  </>;
}
