"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/service-pages";

type FilterKey = "all" | "it" | "elv";
const tabs: Array<{ key: FilterKey; label: string }> = [{ key: "all", label: "All solutions" }, { key: "it", label: "IT services" }, { key: "elv", label: "ELV systems" }];

export function ServiceCatalog({ compact = false, initialFilter = "all" }: { compact?: boolean; initialFilter?: FilterKey }) {
  const [filter, setFilter] = useState<FilterKey>(initialFilter);
  const visible = useMemo(() => services.filter((item) => filter === "all" || (filter === "it" ? item.practice === "IT Services" : item.practice === "ELV Systems")), [filter]);
  return <div className="service-catalog">
    <div className="catalog-toolbar"><div className="catalog-tabs" role="tablist" aria-label="Filter services">{tabs.map((tab) => <button key={tab.key} type="button" role="tab" aria-selected={filter === tab.key} className={filter === tab.key ? "is-active" : ""} onClick={() => setFilter(tab.key)}>{tab.label}<span>{tab.key === "all" ? "11" : tab.key === "it" ? "04" : "07"}</span></button>)}</div><span className="catalog-note">11 dedicated service pages</span></div>
    <div className={`catalog-grid${compact ? " catalog-grid-compact" : ""}`} data-stagger>{visible.map((item) => <article className="service-row" key={item.code}>
      <span className="service-code">{item.code} <small>/ {item.practice === "IT Services" ? "IT" : "ELV"}</small></span>
      {!compact && <Link href={item.path} className="service-thumb" aria-label={`View ${item.title}`}><Image src={item.image} alt="" width={180} height={128} loading="lazy" sizes="180px" /></Link>}
      <div className="service-row-copy"><h3><Link href={item.path}>{item.title}</Link></h3><p>{item.shortDesc}</p><span className="micro-label">{item.category}</span></div>
      <Link className="service-arrow" href={item.path} aria-label={`Explore ${item.title}`}><ArrowUpRight size={18} /></Link>
    </article>)}</div>
  </div>;
}
