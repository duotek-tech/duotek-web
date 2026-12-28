import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";

export function PageHero({ label, title, description, image = "/images/service-infrastructure-hero.webp", imageAlt, breadcrumbs = [], cta = "Plan a project", ctaHref = "/contact/" }: { label: string; title: string; description: string; image?: string; imageAlt: string; breadcrumbs?: Array<{ label: string; href?: string }>; cta?: string; ctaHref?: string }) {
  return <section className="page-hero">
    <div className="page-hero-grid wrap">
      <div className="page-hero-copy"><span className="eyebrow eyebrow-copper">{label}</span><h1>{title}</h1><p>{description}</p><div className="hero-actions"><Link className="button button-copper" href={ctaHref}>{cta} <ArrowUpRight size={16} /></Link><Link className="button button-outline-light" href="/services/">Explore our services <ArrowDown size={15} /></Link></div><Breadcrumbs items={breadcrumbs} /></div>
      <div className="page-hero-media" data-image-reveal><Image src={image} alt={imageAlt} width={1200} height={900} priority fetchPriority="high" sizes="(max-width: 800px) 100vw, 48vw" /><span className="media-index">DUOTEK GROUP <i /> DUBAI · UAE</span></div>
    </div>
  </section>;
}
