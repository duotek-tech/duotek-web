import { adQuery } from "@/lib/campaign";
import { site } from "@/lib/site";

export type DuotekEvent = "consultation_click" | "form_start" | "generate_lead" | "careers_application_submit" | "phone_click" | "whatsapp_click" | "email_click" | "software_outbound_click";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __duotekAnalyticsInitialized?: boolean;
    __duotekLastPagePath?: string;
    __DUOTEK_DISABLE_ANALYTICS__?: boolean;
  }
}

function canTrack() {
  if (typeof window === "undefined" || window.__DUOTEK_DISABLE_ANALYTICS__ || navigator.webdriver || window.location.hostname !== new URL(site.url).hostname) return false;
  try { return window.localStorage.getItem("duotek-analytics-consent") === "accepted"; }
  catch { return false; }
}

export function trackEvent(name: DuotekEvent, params: Record<string, string> = {}) {
  if (!canTrack() || !window.gtag) return;
  window.gtag("event", name, { ...params, page_path: window.location.pathname });
}

export function trackPageView(pathname: string) {
  if (!canTrack() || !window.gtag || window.__duotekLastPagePath === pathname) return;
  const previousPath = window.__duotekLastPagePath;
  let externalReferrer = "";
  if (!previousPath && document.referrer) {
    try {
      const referrer = new URL(document.referrer);
      externalReferrer = `${referrer.origin}${referrer.pathname}`;
    } catch { externalReferrer = ""; }
  }
  window.gtag("event", "page_view", {
    page_title: document.title,
    page_location: `${window.location.origin}${pathname}${previousPath ? "" : adQuery()}`,
    page_path: pathname,
    page_referrer: previousPath ? `${window.location.origin}${previousPath}` : externalReferrer,
  });
  window.__duotekLastPagePath = pathname;
}

export function loadAnalytics() {
  if (!canTrack()) return;
  if (window.__duotekAnalyticsInitialized) {
    window.gtag?.("consent", "update", { analytics_storage: "granted" });
    trackPageView(window.location.pathname);
    return;
  }
  window.__duotekAnalyticsInitialized = true;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  window.gtag("js", new Date());
  window.gtag("config", site.analyticsId, { send_page_view: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${site.analyticsId}`;
  document.head.appendChild(script);
  trackPageView(window.location.pathname);
}

export function revokeAnalyticsConsent() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }
}
