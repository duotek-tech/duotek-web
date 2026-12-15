"use client";

import { ArrowUpRight } from "lucide-react";
import { MouseEvent, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

export function ConsultationButton({ children = "Request a consultation", service = "", serviceCategory = "", className = "button button-copper", location = "content" }: { children?: ReactNode; service?: string; serviceCategory?: string; className?: string; location?: string }) {
  function open(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    trackEvent("consultation_click", { service_name: service, service_category: serviceCategory, cta_location: location });
    window.dispatchEvent(new CustomEvent("duotek:consult", { detail: { service, serviceCategory } }));
  }
  return <button className={className} type="button" onClick={open}>{children}<ArrowUpRight size={16} /></button>;
}
