import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { DirhamAmount } from "@/components/ui/dirham-amount";
import { SectionIntro } from "@/components/ui/section-intro";
import { serviceGuides } from "@/content/service-guides";
import type { GuideBlock } from "@/content/service-guides";

function StepsBlock({ block }: { block: Extract<GuideBlock, { kind: "steps" }> }) {
  return <section className="method-section section-pad"><div className="wrap">
    <SectionIntro label={block.label} title={<>{block.title} <em>{block.accent}</em></>} copy={block.copy} dark />
    <div className="method-line" />
    <ol className="method-steps">{block.items.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
  </div></section>;
}

function TableBlock({ block }: { block: Extract<GuideBlock, { kind: "table" }> }) {
  return <section className="compare-section section-pad"><div className="wrap">
    <SectionIntro label={block.label} title={<>{block.title} <em>{block.accent}</em></>} copy={block.copy} />
    <div className="compare-scroll" role="region" aria-label={block.name} tabIndex={0}><table className="compare-table">
      <thead><tr><td />{block.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>{block.rows.map((row) => <tr key={row.label}><th scope="row">{row.label}</th>{row.values.map((value, index) => <td key={block.columns[index]}>{value}</td>)}</tr>)}</tbody>
    </table></div>
    {block.note && <p className="compare-note">{block.note}</p>}
    {block.link && <p className="compare-note"><Link href={block.link.href}>{block.link.text} <ArrowUpRight size={14} aria-hidden="true" /></Link></p>}
  </div></section>;
}

function PriceBlock({ block }: { block: Extract<GuideBlock, { kind: "price" }> }) {
  return <section className="care-plans section-pad" id="price"><div className="wrap service-intro-layout">
    <div><SectionIntro label={block.label} title={<>{block.title} <em>{block.accent}</em></>} copy={block.copy} /><p className="care-plan-small-print">{block.note}</p></div>
    <article className="care-plan care-plan-featured">
      <h3>{block.name}</h3>
      <p className="care-plan-price"><DirhamAmount amount={block.amount} /> for {block.unit}</p>
      <p className="care-plan-audience">{block.listLabel}</p>
      <ul className="check-list">{block.items.map((item) => <li key={item}><span><Check size={15} aria-hidden="true" /></span>{item}</li>)}</ul>
      <div className="care-plan-footer"><a className="button button-copper" href="#enquiry">Ask about this price <ArrowDown size={16} aria-hidden="true" /></a></div>
    </article>
  </div></section>;
}

function ListBlock({ block }: { block: Extract<GuideBlock, { kind: "list" }> }) {
  return <section className="service-detail-scope section-pad"><div className="wrap scope-layout">
    <div><SectionIntro label={block.label} title={<>{block.title} <em>{block.accent}</em></>} copy={block.copy} />{block.checks && <ul className="check-list">{block.checks.map((item) => <li key={item}><span><Check size={15} aria-hidden="true" /></span>{item}</li>)}</ul>}</div>
    <div className="scope-deliverables guide-list"><span className="eyebrow">{block.aside.label}</span>{block.aside.title && <h2>{block.aside.title}</h2>}<ul>{block.aside.items.map((item, index) => <li key={item.text}><span>{String(index + 1).padStart(2, "0")}</span><div>{item.title && <h3>{item.title}</h3>}{item.text}</div></li>)}</ul></div>
  </div></section>;
}

export function ServiceGuide({ code }: { code: string }) {
  return serviceGuides[code]?.map((block) => {
    if (block.kind === "steps") return <StepsBlock block={block} key={block.label} />;
    if (block.kind === "price") return <PriceBlock block={block} key={block.label} />;
    if (block.kind === "table") return <TableBlock block={block} key={block.label} />;
    return <ListBlock block={block} key={block.label} />;
  });
}
