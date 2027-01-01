"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadAnalytics, trackPageView } from "@/lib/analytics";
import { markWhatsAppLink } from "@/lib/campaign";

export function SiteAnalytics() {
  const pathname = usePathname();
  useEffect(() => { loadAnalytics(); }, []);
  useEffect(() => { trackPageView(pathname); }, [pathname]);
  useEffect(() => {
    document.addEventListener("click", markWhatsAppLink, true);
    return () => document.removeEventListener("click", markWhatsAppLink, true);
  }, []);
  return null;
}
