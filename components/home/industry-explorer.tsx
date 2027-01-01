"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/site";
import { IndustryServiceLink } from "@/components/ui/industry-link";

export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const industry = industries[active];
  return <div className="industry-explorer" data-reveal>
    <div className="industry-tabs" role="tablist" aria-label="Explore industries">{industries.map((item, index) => <button type="button" role="tab" aria-selected={active === index} aria-controls="industry-panel" id={`industry-tab-${index}`} key={item.slug} className={active === index ? "is-active" : ""} onClick={() => setActive(index)}>{item.name}</button>)}</div>
    <div className="industry-panel" id="industry-panel" role="tabpanel" aria-labelledby={`industry-tab-${active}`}>
      <div className="industry-image"><Image key={industry.image} src={industry.image} alt={`${industry.name} environment`} width={1200} height={820} sizes="(max-width: 800px) 100vw, 55vw" /></div>
      <div className="industry-copy"><span className="eyebrow">Built for the environment</span><h3>{industry.name}</h3><p>{industry.text}</p><span className="micro-label">Relevant systems</span><div className="industry-tags">{industry.solutions.map((solution) => <IndustryServiceLink key={solution} label={solution} />)}</div><Link className="text-link" href="/contact/">Discuss a site <ArrowUpRight size={15} /></Link></div>
    </div>
  </div>;
}
