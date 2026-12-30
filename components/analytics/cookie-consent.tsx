"use client";

import { useEffect, useRef, useState } from "react";
import { loadAnalytics, revokeAnalyticsConsent } from "@/lib/analytics";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const banner = useRef<HTMLElement>(null);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(!localStorage.getItem("duotek-analytics-consent")));
    const open = () => setVisible(true);
    window.addEventListener("duotek:privacy-settings", open);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("duotek:privacy-settings", open); };
  }, []);
  // The WhatsApp button stays visible above this message, so the styles need the height of the message.
  useEffect(() => {
    const box = banner.current;
    if (!visible || !box) return;
    const root = document.documentElement;
    const measure = () => root.style.setProperty("--consent-height", `${box.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => { observer.disconnect(); root.style.removeProperty("--consent-height"); };
  }, [visible]);
  function choose(value: "accepted" | "rejected") {
    localStorage.setItem("duotek-analytics-consent", value);
    setVisible(false);
    if (value === "accepted") loadAnalytics();
    else revokeAnalyticsConsent();
  }
  return visible ? <aside ref={banner} className="consent-banner" aria-label="Privacy choices"><div><strong>Privacy choices</strong><p>We use cookies to understand how visitors use this website. See our <a href="/privacy/">privacy notice</a>.</p></div><div className="consent-actions"><button type="button" onClick={() => choose("rejected")}>Accept only essential</button><button className="button button-copper" type="button" onClick={() => choose("accepted")}>Accept all cookies</button></div></aside> : null;
}
