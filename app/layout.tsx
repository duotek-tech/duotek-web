import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionSystem } from "@/components/motion/motion-system";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { ConsultationDialog } from "@/components/forms/consultation-dialog";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { titleSuffix } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

/** Served from our own domain, so pages do not wait for another server. One variable file per family; see app/fonts/README.md. */
const dmSans = localFont({
  src: [
    { path: "./fonts/dm-sans-latin.woff2", weight: "400" },
    { path: "./fonts/dm-sans-latin.woff2", weight: "500" },
    { path: "./fonts/dm-sans-latin.woff2", weight: "600" },
    { path: "./fonts/dm-sans-latin.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-dm-sans",
});
const manrope = localFont({
  src: [
    { path: "./fonts/manrope-latin.woff2", weight: "400" },
    { path: "./fonts/manrope-latin.woff2", weight: "500" },
    { path: "./fonts/manrope-latin.woff2", weight: "600" },
    { path: "./fonts/manrope-latin.woff2", weight: "700" },
    { path: "./fonts/manrope-latin.woff2", weight: "800" },
  ],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "IT, ELV & Software Company in Dubai | Duotek Group", template: `%s | ${titleSuffix}` },
  description: "IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE. Plan IT AMC, networking, structured cabling, CCTV and connected building projects with Duotek Group.",
  applicationName: site.publicName,
  verification: { google: site.searchConsoleVerification },
  openGraph: { type: "website", locale: "en_AE", siteName: site.publicName, title: "IT, ELV & Software Company in Dubai | Duotek Group", description: "IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE.", url: site.url, images: [{ url: "/images/og-duotek-share.jpg", width: 1200, height: 630, alt: "Duotek Group — IT, ELV and technology solutions in Dubai" }] },
  twitter: { card: "summary_large_image", title: "IT, ELV & Software Company in Dubai | Duotek Group", description: "IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE.", images: ["/images/og-duotek-share.jpg"] },
  icons: { icon: [{ url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" }, { url: "/icons/duotek-mark-v2.png", type: "image/png", sizes: "32x32" }], apple: "/icons/apple-touch-icon-v2.png" },
};

export const viewport: Viewport = { themeColor: "#10191e", width: "device-width", initialScale: 1 };

const organizationGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${site.url}/#organization`,
      name: site.publicName,
      legalName: site.legalName,
      alternateName: ["DUOTEK Information Technologies LLC", "Duotek"],
      url: `${site.url}/`,
      logo: { "@type": "ImageObject", url: `${site.url}/images/duotek-logo-transparent.webp` },
      image: `${site.url}/images/hero-workspace-v2.webp`,
      foundingDate: site.founded,
      telephone: site.phoneTel,
      email: site.salesEmail,
      address: { "@type": "PostalAddress", streetAddress: "MAI Tower, Office 1301, Suite 13, Al Nahda 1", addressLocality: "Dubai", addressRegion: "Dubai", addressCountry: "AE" },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      contactPoint: [
        { "@type": "ContactPoint", contactType: "sales", email: site.salesEmail, telephone: site.phoneTel, areaServed: "AE", availableLanguage: ["en"] },
        { "@type": "ContactPoint", contactType: "customer support", email: site.generalEmail, telephone: site.phoneTel, areaServed: "AE", availableLanguage: ["en"] },
      ],
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "17:30" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "08:30", closes: "13:00" },
      ],
      subOrganization: {
        "@type": "Organization",
        "@id": "https://software.duotek.ae/#organization",
        name: "Duotek Software",
        legalName: site.legalName,
        url: site.softwareUrl,
        description: "Digital product and software engineering division of Duotek Group in Dubai, UAE.",
      },
      sameAs: [site.social.linkedinUrl, site.social.instagramUrl, site.social.facebookUrl],
      hasMap: site.mapsUrl,
      description: "IT, ELV and custom software company serving businesses and connected properties in Dubai and across the UAE.",
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.publicName,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-AE",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AE" className={`${dmSans.variable} ${manrope.variable}`}><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><div id="main-content">{children}</div><SiteFooter /><FloatingWhatsApp /><script id="duotek-organization" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraph) }} /><SiteAnalytics /><MotionSystem /><CookieConsent /><ConsultationDialog /></body></html>;
}
