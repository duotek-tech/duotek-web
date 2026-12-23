"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { carePlanBySlug } from "@/content/care-plans";
import { navigationServices } from "@/content/navigation-services";
import { trackEvent } from "@/lib/analytics";

type FormKind = "enquiry" | "survey";

export function EnquiryForm({ initialService = "", initialServiceCategory = "", kind = "enquiry", compact = false }: { initialService?: string; initialServiceCategory?: string; kind?: FormKind; compact?: boolean }) {
  const [service, setService] = useState(initialService);
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const formStarted = useRef(false);
  const submitting = useRef(false);
  const messageField = useRef<HTMLTextAreaElement>(null);
  const selectedServiceCategory = navigationServices.find((item) => item.title === service)?.practice || initialServiceCategory || (service.toLowerCase().includes("software") ? "Software Engineering" : "General Enquiry");
  const selectOptions = [...navigationServices.map((item) => item.title), "General consultation / site survey", "Custom software engineering", "Other project enquiry"];

  function recordFormStart() {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("form_start", { form_type: kind, service_name: service, service_category: selectedServiceCategory });
  }

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (!requested) return;
    const frame = window.requestAnimationFrame(() => setService(requested));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  // Care plan buttons link to /contact/?plan=<slug>: preselect the service and name the plan in the message.
  useEffect(() => {
    if (kind !== "survey") return;
    const plan = carePlanBySlug(new URLSearchParams(window.location.search).get("plan") ?? "");
    const planService = navigationServices.find((item) => item.path === plan?.servicePath);
    if (!plan || !planService) return;
    const frame = window.requestAnimationFrame(() => {
      setService(planService.title);
      if (messageField.current && !messageField.current.value) messageField.current.value = `I would like to ask about the ${plan.name} plan (${plan.group}, from AED ${plan.price} / month).\n`;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [kind]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setState("sending");
    setError("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const serviceInterest = String(formData.get("service") ?? service).trim();
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData, headers: { Accept: "application/json" } });
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Please try again or contact our team directly.");
      trackEvent("generate_lead", {
        form_location: window.location.pathname,
        form_name: "project_enquiry",
        ...(serviceInterest ? { service_interest: serviceInterest } : {}),
      });
      setState("success");
      form.reset();
      setService("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Your message could not be sent. Please try again.");
      setState("error");
      submitting.current = false;
    }
  }

  if (state === "success") return <div className="form-success" role="status"><span><Check size={18} /></span><h3>Thank you. Your enquiry is on its way.</h3><p>The Duotek Group team will review your message and get back to you.</p><button className="text-link" type="button" onClick={() => { submitting.current = false; formStarted.current = false; setState("idle"); }}>Send another enquiry <ArrowUpRight size={15} /></button></div>;

  return <form className={`enquiry-form${compact ? " enquiry-form-compact" : ""}`} onFocusCapture={recordFormStart} onSubmit={submit}>
    <input type="hidden" name="access_key" value="c4aa15c7-6c6f-4710-814a-abb81bd245cd" />
    <input type="hidden" name="subject" value={kind === "survey" ? "Duotek Group — site survey request" : "Duotek Group — consultation enquiry"} />
    <input type="hidden" name="from_name" value="Duotek Group Website" />
    <div className="form-field"><label htmlFor={`name-${kind}`}>Name / Company</label><input id={`name-${kind}`} name="name" autoComplete="name" placeholder="Your name and company" required /></div>
    <div className="form-row"><div className="form-field"><label htmlFor={`email-${kind}`}>Work email</label><input id={`email-${kind}`} name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></div><div className="form-field"><label htmlFor={`phone-${kind}`}>Phone</label><input id={`phone-${kind}`} name="phone" type="tel" autoComplete="tel" placeholder="+971" /></div></div>
    <div className="form-field"><label htmlFor={`service-${kind}`}>What can we help with?</label><select id={`service-${kind}`} name="service" value={service} onChange={(event) => setService(event.target.value)}><option value="">Select a service or project type</option>{service && !selectOptions.includes(service) && <option value={service}>{service}</option>}<option>General consultation / site survey</option>{navigationServices.map((item) => <option key={item.path} value={item.title}>{item.title}</option>)}<option>Custom software engineering</option><option>Other project enquiry</option></select></div>
    <div className="form-field"><label htmlFor={`message-${kind}`}>A little about the project</label><textarea ref={messageField} id={`message-${kind}`} name="message" rows={compact ? 3 : 4} placeholder="Location, timeline and the systems you have in mind" required /></div>
    {state === "error" && <p className="form-error" role="alert">{error}</p>}
    <div className="form-submit-row"><p>By submitting, you agree to our <a href="/privacy/">privacy notice</a>.</p><button className="button button-ink" type="submit" disabled={state === "sending"}>{state === "sending" ? <><LoaderCircle className="spin" size={16} /> Sending…</> : <>Send enquiry <ArrowUpRight size={16} /></>}</button></div>
  </form>;
}

export function CareerApplicationForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const formStarted = useRef(false);
  const submitting = useRef(false);

  function recordCareerFormStart() {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("form_start", { form_type: "careers_application" });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setSending(true); setError("");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: new FormData(event.currentTarget), headers: { Accept: "application/json" } });
      const data = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || !data.success) throw new Error(data.message || "Please email your CV to info@duotek.ae.");
      trackEvent("careers_application_submit", { form_type: "careers_application" }); setSent(true);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "We could not send this application. Please email your CV to info@duotek.ae."); }
    finally { setSending(false); submitting.current = false; }
  }

  if (sent) return <p className="form-success" role="status">Thank you for your interest. Your application has been sent to Duotek Group.</p>;
  return <form className="enquiry-form" onFocusCapture={recordCareerFormStart} onSubmit={submit}><input type="hidden" name="access_key" value="7eef1108-e8cb-403d-8e43-e613b5bf992e" /><input type="hidden" name="subject" value="Duotek Group careers application" /><div className="form-field"><label htmlFor="career-name">Name</label><input id="career-name" name="name" required autoComplete="name" /></div><div className="form-field"><label htmlFor="career-email">Email</label><input id="career-email" name="email" type="email" required autoComplete="email" /></div><div className="form-field"><label htmlFor="career-role">Role of interest</label><select id="career-role" name="role"><option>Outdoor Sales Executive</option><option>Sales & Marketing Executive</option><option>IT Sales Executive</option><option>General application</option></select></div><div className="form-field"><label htmlFor="career-message">Experience and a link to your CV / profile</label><textarea id="career-message" name="message" rows={4} required /></div>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-copper" disabled={sending} type="submit">{sending ? "Sending…" : "Submit application"} <ArrowUpRight size={16} /></button></form>;
}
