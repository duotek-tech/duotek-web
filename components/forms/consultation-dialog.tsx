"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function ConsultationDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [service, setService] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  useEffect(() => {
    const open = (event: Event) => {
      const requested = (event as CustomEvent<{ service?: string }>).detail?.service || "";
      const category = (event as CustomEvent<{ serviceCategory?: string }>).detail?.serviceCategory || "";
      setService(requested);
      setServiceCategory(category);
      dialog.current?.showModal();
    };
    window.addEventListener("duotek:consult", open);
    return () => window.removeEventListener("duotek:consult", open);
  }, []);
  return <dialog className="consult-dialog" ref={dialog} aria-labelledby="consult-dialog-title" onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}>
    <div className="consult-dialog-top"><span className="eyebrow">Duotek Group / project enquiry</span><button className="icon-button" type="button" aria-label="Close consultation form" onClick={() => dialog.current?.close()}><X size={20} /></button></div>
    <h2 id="consult-dialog-title">Let’s understand what you need.</h2><p>Tell us about the site, systems and support you are considering.</p>
    <EnquiryForm key={service} initialService={service} initialServiceCategory={serviceCategory} compact />
  </dialog>;
}
