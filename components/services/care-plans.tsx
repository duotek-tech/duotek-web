import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { DirhamAmount } from "@/components/ui/dirham-amount";
import { SectionIntro } from "@/components/ui/section-intro";
import { carePlanGroups, carePlanSmallPrint } from "@/content/care-plans";

export function CarePlans({ serviceCode }: { serviceCode: string }) {
  const group = carePlanGroups[serviceCode];
  if (!group) return null;
  return <section className="care-plans section-pad" id="plans"><div className="wrap">
    <SectionIntro label="Monthly plans / Indicative pricing" title={<>{group.title} <em>plans.</em></>} copy={group.intro} />
    <div className="care-plan-grid">{group.plans.map((plan) => <article className={`care-plan${plan.recommended ? " care-plan-featured" : ""}`} key={plan.slug}>
      {plan.recommended && <span className="care-plan-label">Recommended for most offices</span>}
      <h3>{plan.name}</h3>
      <p className="care-plan-price">From <DirhamAmount amount={plan.price} /> / month</p>
      <p className="care-plan-audience">{plan.audience}</p>
      <ul className="check-list">{plan.inclusions.map((item) => <li key={item}><span><Check size={15} aria-hidden="true" /></span>{item}</li>)}</ul>
      <div className="care-plan-footer">
        {plan.responseTarget && <p>Response target: <strong>{plan.responseTarget}</strong></p>}
        <Link className={`button ${plan.recommended ? "button-copper" : "button-ink"}`} href={`/contact/?plan=${plan.slug}`}>Ask about {plan.name} <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </article>)}</div>
    <p className="care-plan-small-print">{carePlanSmallPrint}</p>
  </div></section>;
}
