import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/services/service-detail";
import { elvServices, serviceBySlug } from "@/content/service-pages";
import { pageMetadata, serviceMetaTitle } from "@/lib/seo/metadata";

export const dynamicParams = false;
export function generateStaticParams() { return elvServices.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service || service.practice !== "ELV Systems") return {};
  return pageMetadata({ title: service.seoTitle ?? serviceMetaTitle(service.title), description: service.description, canonical: service.path, image: service.image, imageAlt: service.alt });
}
export default async function ElvServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = serviceBySlug(slug);
  if (!service || service.practice !== "ELV Systems") notFound();
  return <ServiceDetail service={service} />;
}
