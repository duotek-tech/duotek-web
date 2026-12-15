"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadAnalytics, trackPageView } from "@/lib/analytics";

export function SiteAnalytics() {
  const pathname = usePathname();
  useEffect(() => { loadAnalytics(); }, []);
  useEffect(() => { trackPageView(pathname); }, [pathname]);
  return null;
}
