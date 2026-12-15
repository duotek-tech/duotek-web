import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionSystem } from "@/components/motion/motion-system";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { ConsultationDialog } from "@/components/forms/consultation-dialog";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "IT, ELV & Software Company in Dubai | Duotek Group", template: "%s | Duotek Group" },
  description: "IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE. Plan IT AMC, networking, structured cabling, CCTV and connected building projects with Duotek Group.",
  applicationName: site.publicName,
  alternates: { canonical: "/" },
  verification: { google: site.searchConsoleVerification },
  openGraph: { type: "website", locale: "en_AE", siteName: site.publicName, title: "IT, ELV & Software Company in Dubai | Duotek Group", description: "IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE.", url: site.url, images: [{ url: "/images/og-duotek-share.jpg", width: 1200, height: 630, alt: "Duotek Group — IT, ELV and technology solutions in Dubai" }] },
  twitter: { card: "summary_large_image", title: "IT, ELV & Software Company in Dubai | Duotek Group", description: "IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE.", images: ["/images/og-duotek-share.jpg"] },
  icons: { icon: [{ url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" }, { url: "/icons/duotek-mark-v2.png", type: "image/png", sizes: "32x32" }], apple: "/icons/apple-touch-icon-v2.png" },
};

export const viewport: Viewport = { themeColor: "#10191e", width: "device-width", initialScale: 1 };

const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: site.legalName,
  alternateName: site.publicName,
  url: site.url,
  logo: `${site.url}/images/duotek-logo-transparent.webp`,
  image: `${site.url}/images/hero-workspace-v2.webp`,
  foundingDate: site.founded,
  telephone: site.phoneTel,
  email: site.salesEmail,
  address: { "@type": "PostalAddress", streetAddress: "Business Village, Block B, Suite 903, Deira", addressLocality: "Dubai", addressRegion: "Dubai", addressCountry: "AE" },
  geo: { "@type": "GeoCoordinates", latitude: 25.2631, longitude: 55.3275 },
  areaServed: ["Dubai", "United Arab Emirates"],
  sameAs: [site.social.instagramUrl, site.social.facebookUrl],
  description: "IT, ELV and software engineering services for businesses and connected properties in Dubai and across the UAE.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-AE"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /></head><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><div id="main-content">{children}</div><SiteFooter /><FloatingWhatsApp /><Script id="duotek-organization" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /><SiteAnalytics /><MotionSystem /><CookieConsent /><ConsultationDialog /></body></html>;
}
