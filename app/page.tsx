import { Homepage } from "@/components/home/homepage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({ title: "Duotek Group | IT, ELV & Software Company in Dubai", absoluteTitle: true, description: "IT support, networks, cabling, CCTV, phones and custom software from one Dubai team. See our services and how a project runs, from site survey to support.", canonical: "/" });

export default function HomePage() { return <Homepage />; }
