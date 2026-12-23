import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Brand suffix the root layout title template adds to page titles. */
export const titleSuffix = "Duotek";

type PageMetadataInput = {
  title: string;
  /** Use the title exactly as written, without the "| Duotek" suffix, in the title, og:title and twitter:title. */
  absoluteTitle?: boolean;
  description: string;
  canonical: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

export function pageMetadata({ title, absoluteTitle = false, description, canonical, image = "/images/og-duotek-share.jpg", imageAlt = "Duotek Group — IT, ELV and software engineering in Dubai", type = "website" }: PageMetadataInput): Metadata {
  const url = `${site.url}${canonical}`;
  const socialTitle = absoluteTitle ? title : `${title} | ${titleSuffix}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: { type, siteName: site.publicName, title: socialTitle, description, url, images: [{ url: image, alt: imageAlt }] },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
