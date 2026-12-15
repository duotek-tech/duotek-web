"use client";

import { useEffect, useState } from "react";
import { loadAnalytics, revokeAnalyticsConsent } from "@/lib/analytics";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(!localStorage.getItem("duotek-analytics-consent")));
    const open = () => setVisible(true);
    window.addEventListener("duotek:privacy-settings", open);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("duotek:privacy-settings", open); };
  }, []);
  function choose(value: "accepted" | "rejected") {
    localStorage.setItem("duotek-analytics-consent", value);
    setVisible(false);
    if (value === "accepted") loadAnalytics();
    else revokeAnalyticsConsent();
  }
  return visible ? <aside className="consent-banner" aria-label="Privacy choices"><div><strong>Privacy choices</strong><p>Duotek uses Google Analytics to understand website use. Analytics is optional; enquiry forms work without it. See our <a href="/privacy/">privacy notice</a>.</p></div><div className="consent-actions"><button type="button" onClick={() => choose("rejected")}>Essential only</button><button className="button button-copper" type="button" onClick={() => choose("accepted")}>Allow analytics</button></div></aside> : null;
}
