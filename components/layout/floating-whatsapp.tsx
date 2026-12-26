"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigationServices, softwareTopic } from "@/content/navigation-services";
import { site, whatsappUrlFor } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppMark } from "@/components/ui/brand-icons";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const button = useRef<HTMLAnchorElement>(null);
  const [occluded, setOccluded] = useState(false);
  const path = `${pathname.replace(/\/$/, "")}/`;
  const topic = path === "/software/" ? softwareTopic : navigationServices.find((item) => item.path === path)?.topic;

  useEffect(() => {
    const updateOcclusion = () => {
      const bounds = button.current?.getBoundingClientRect();
      if (!bounds) return;
      const overlapsForm = [...document.querySelectorAll("form")].some((form) => {
        const rect = form.getBoundingClientRect();
        const visible = rect.width > 0 && rect.height > 0;
        return visible && bounds.left < rect.right && bounds.right > rect.left && bounds.top < rect.bottom && bounds.bottom > rect.top;
      });
      setOccluded(overlapsForm);
    };
    let frame = 0;
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateOcclusion);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const observer = new MutationObserver(scheduleUpdate);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer.disconnect();
    };
  }, [pathname]);

  return <a ref={button} className={`floating-whatsapp${occluded ? " is-occluded" : ""}`} href={topic ? whatsappUrlFor(topic) : site.social.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" onClick={() => trackEvent("whatsapp_click", { cta_location: "floating_whatsapp" })}>
    <WhatsAppMark />
    <span className="floating-whatsapp-tooltip" aria-hidden="true">Chat with us on WhatsApp</span>
  </a>;
}
