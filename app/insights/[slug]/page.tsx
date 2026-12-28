import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { insights } from "@/content/insights";
import type { InsightParagraph } from "@/content/insights";
import { site } from "@/lib/site";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { CompareTable } from "@/components/ui/compare-table";
import { TrackedAnchor } from "@/components/ui/tracked-anchor";
import { pageMetadata } from "@/lib/seo/metadata";

function ArticleLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (href.startsWith(site.softwareUrl)) return <TrackedAnchor className={className} href={href} target="_blank" rel="noreferrer" event="software_outbound_click">{children}</TrackedAnchor>;
  return <Link className={className} href={href}>{children}</Link>;
}

function ArticleParagraph({ content }: { content: InsightParagraph }) {
  if (typeof content === "string") return <p>{content}</p>;
  if ("table" in content) return <CompareTable table={content.table} />;
  if ("list" in content) {
    const List = content.ordered ? "ol" : "ul";
    return <List className="article-list">{content.list.map((item) => <li key={item}>{item}</li>)}</List>;
  }
  return <p>{content.before}<ArticleLink href={content.href}>{content.linkText}</ArticleLink>{content.after}</p>;
}

export const dynamicParams = false;
export function generateStaticParams() { return insights.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const article = insights.find((item) => item.slug === slug);
  return article ? pageMetadata({ title: article.seoTitle || article.title, absoluteTitle: article.seoTitleAbsolute, description: article.seoDescription || article.description, canonical: `/insights/${slug}/`, image: article.image, imageAlt: article.imageAlt, type: "article" }) : {};
}

export default async function InsightArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const article = insights.find((item) => item.slug === slug); if (!article) notFound();
  const canonical = `${site.url}/insights/${slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    ...(article.image ? { image: { "@type": "ImageObject", url: `${site.url}${article.image}`, ...(article.imageAlt ? { caption: article.imageAlt } : {}) } } : {}),
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.modifiedAt ? { dateModified: article.modifiedAt } : {}),
    inLanguage: "en-AE",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.publicName, url: `${site.url}/` },
    publisher: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.legalName, url: `${site.url}/` },
  };
  const ctaTitle = article.ctaTitle || "Planning an IT or ELV infrastructure project?";
  const ctaDescription = article.ctaDescription || "Discuss your site scope, connected systems and operational requirements with the Duotek Group team.";
  const ctaHref = article.ctaHref || "/contact/";
  const ctaLabel = article.ctaLabel || "Request a consultation";
  return <main><article className="article-page"><header className="article-header"><div className="wrap"><Breadcrumbs items={[{ label: "Insights", href: "/insights/" }, { label: article.title }]} /><span className="eyebrow">{article.category} <i /> {article.readTime}</span><h1>{article.title}</h1><p>{article.description}</p>{article.publishedAt && <p className="article-date">Published <time dateTime={article.publishedAt}>{article.publishedAt}</time>{article.modifiedAt && article.modifiedAt !== article.publishedAt && <> · Updated <time dateTime={article.modifiedAt}>{article.modifiedAt}</time></>}</p>}</div></header><div className="article-body wrap">{article.image && <figure className="article-featured"><Image src={article.image} alt={article.imageAlt || ""} width={1200} height={750} priority fetchPriority="high" sizes="(max-width: 850px) 100vw, 850px" /><figcaption>{article.imageAlt}</figcaption></figure>}{article.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph, index) => <ArticleParagraph content={paragraph} key={`${section.heading}-${index}`} />)}</section>)}{article.faqs?.length ? <section className="article-faq"><h2>Frequently asked questions</h2>{article.faqs.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section> : null}{article.relatedLinks?.length ? <section className="article-related"><h2>Related services and reading</h2><ul>{article.relatedLinks.map((item) => <li key={item.href}><Link href={item.href}>{item.title} <ArrowUpRight size={14} /></Link></li>)}</ul></section> : null}{article.references?.length ? <section className="article-references"><h2>Authoritative references</h2><ul>{article.references.map((item) => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title} <ArrowUpRight size={13} /></a></li>)}</ul></section> : null}<aside className="article-cta"><span className="eyebrow">Duotek Group / Dubai and across the UAE</span><h2>{ctaTitle}</h2><p>{ctaDescription}</p><div className="hero-actions"><Link className="button button-ink" href={ctaHref}>{ctaLabel} <ArrowUpRight size={15} /></Link>{article.ctaSecondaryHref && article.ctaSecondaryLabel && <ArticleLink className="text-link" href={article.ctaSecondaryHref}>{article.ctaSecondaryLabel} <ArrowUpRight size={15} /></ArticleLink>}</div></aside><Link className="article-back" href="/insights/"><ArrowLeft size={15} /> Back to insights</Link></div></article><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /></main>;
}
