import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on Duotek Group.",
  robots: { index: false, follow: false },
};

export default function NotFound() { return <main className="not-found"><div><span className="eyebrow">404 / Route not found</span><h1>This connection <em>couldn’t be found.</em></h1><p>The page may have moved. Continue to the homepage or browse Duotek Group services.</p><div className="hero-actions"><Link className="button button-copper" href="/">Back to homepage <ArrowUpRight size={16} /></Link><Link className="button button-outline-light" href="/services/">Browse services <ArrowUpRight size={16} /></Link></div></div></main>; }
