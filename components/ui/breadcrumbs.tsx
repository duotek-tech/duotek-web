import Link from "next/link";
import { site } from "@/lib/site";

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  const breadcrumbItems = [{ name: "Home", item: `${site.url}/` }, ...items.map((item) => ({ name: item.label, ...(item.href ? { item: `${site.url}${item.href}` } : {}) }))];
  const jsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumbItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, ...(item.item ? { item: item.item } : {}) })) };
  return <><nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li>{items.map((item, index) => <li key={`${item.label}-${index}`} aria-current={index === items.length - 1 ? "page" : undefined}>{item.href && index !== items.length - 1 ? <Link href={item.href}>{item.label}</Link> : item.label}</li>)}</ol></nav><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></>;
}
