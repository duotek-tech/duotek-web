import { Homepage } from "@/components/home/homepage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({ title: "Duotek Group | IT, ELV & Software Company in Dubai", description: "Duotek Group designs, installs and supports IT infrastructure, ELV systems and custom software for businesses in Dubai and across the UAE.", canonical: "/" });

export default function HomePage() { return <Homepage />; }
