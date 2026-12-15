"use client";

import { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEvent, DuotekEvent } from "@/lib/analytics";

export function TrackedAnchor({ event, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { event: DuotekEvent; children: ReactNode }) {
  return <a {...props} onClick={(click) => { props.onClick?.(click); if (!click.defaultPrevented) trackEvent(event, { cta_location: "link" }); }}>{children}</a>;
}
