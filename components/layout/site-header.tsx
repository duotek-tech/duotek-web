"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation, site } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { navigationServices } from "@/content/navigation-services";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDetailsElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (open) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        mobileDrawerRef.current?.querySelector<HTMLElement>("a, summary, button")?.focus();
      });
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setOpen(false);
        }
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.cancelAnimationFrame(frame);
        document.body.classList.remove("menu-open");
        window.removeEventListener("keydown", onKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      menuToggleRef.current?.focus();
    }

    const onDesktopEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && servicesMenuRef.current?.open) {
        servicesMenuRef.current.open = false;
        servicesMenuRef.current.querySelector("summary")?.focus();
      }
    };
    window.addEventListener("keydown", onDesktopEscape);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onDesktopEscape);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Link className="brand" href="/" aria-label="Duotek Group home" onClick={() => setOpen(false)}>
          <Image src="/images/duotek-logo-transparent.webp" width={218} height={64} alt="Duotek Group" priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation" onClick={(event) => {
          if ((event.target as HTMLElement).closest("a") && servicesMenuRef.current) servicesMenuRef.current.open = false;
        }}>
          <Link href="/">Home</Link>
          <details ref={servicesMenuRef} className="nav-menu">
            <summary>Services <ChevronDown size={14} aria-hidden="true" /></summary>
            <div className="mega-menu">
              <div><span className="micro-label">IT SERVICES</span>{navigationServices.filter((item) => item.practice === "IT Services").map((item) => <Link key={item.path} href={item.path}>{item.title}</Link>)}</div>
              <div><span className="micro-label">ELV SYSTEMS</span>{navigationServices.filter((item) => item.practice === "ELV Systems").map((item) => <Link key={item.path} href={item.path}>{item.title}</Link>)}</div>
              <div className="mega-aside"><span className="micro-label">ONE CONNECTED PARTNER</span><h3>Technology that works together.</h3><Link className="text-link" href="/services/">Explore all services <ArrowUpRight size={15} /></Link></div>
            </div>
          </details>
          {navigation.filter((item) => ["Industries", "Software", "About", "Insights"].includes(item.label)).map((item) => <Link key={item.label} href={item.href}>{item.label}</Link>)}
          <Link href="/careers/">Careers</Link>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${site.phoneTel}`} aria-label={`Call ${site.phone}`} onClick={() => trackEvent("phone_click")}><Phone size={15} /><span>{site.phone}</span></a>
          <button className="button button-copper header-cta" type="button" onClick={() => { trackEvent("consultation_click", { cta_location: "header" }); window.dispatchEvent(new CustomEvent("duotek:consult", { detail: { service: "" } })); }}>Request a consultation <ArrowUpRight size={15} /></button>
          <button ref={menuToggleRef} className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <div ref={mobileDrawerRef} id="mobile-navigation" className={`mobile-navigation${open ? " is-open" : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => <Link key={item.label} href={item.href} onClick={() => setOpen(false)}>{item.label}<ArrowUpRight size={15} /></Link>)}
          <details><summary>IT services <ChevronDown size={15} /></summary>{navigationServices.filter((item) => item.practice === "IT Services").map((item) => <Link key={item.path} href={item.path} onClick={() => setOpen(false)}>{item.title}</Link>)}</details>
          <details><summary>ELV systems <ChevronDown size={15} /></summary>{navigationServices.filter((item) => item.practice === "ELV Systems").map((item) => <Link key={item.path} href={item.path} onClick={() => setOpen(false)}>{item.title}</Link>)}</details>
        </nav>
        <div className="mobile-nav-bottom"><a href={`tel:${site.phoneTel}`} onClick={() => trackEvent("phone_click")}>{site.phone}</a><button className="button button-copper" type="button" onClick={() => { setOpen(false); trackEvent("consultation_click", { cta_location: "mobile_navigation" }); window.dispatchEvent(new CustomEvent("duotek:consult", { detail: { service: "" } })); }}>Request a consultation <ArrowUpRight size={15} /></button></div>
      </div>
    </header>
  );
}
