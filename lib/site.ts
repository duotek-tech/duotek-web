const whatsappNumber = "971505049838";
const whatsappMessage = "Hello Duotek Group, I would like to enquire about your IT and ELV services.";

export const site = {
  url: "https://duotek.ae",
  publicName: "Duotek Group",
  legalName: "Duotek International LLC",
  founded: "2015",
  phone: "+971 50 504 9838",
  phoneTel: "+971505049838",
  salesEmail: "sales@duotek.ae",
  generalEmail: "info@duotek.ae",
  address: "MAI Tower, Office 1301, Suite 13, Al Nahda 1, Dubai, UAE",
  /** Our Google Maps listing, "Duotek International LLC" */
  mapsUrl: "https://www.google.com/maps?cid=6756720252528816224",
  softwareUrl: "https://software.duotek.ae/",
  social: {
    whatsappNumber,
    whatsappMessage,
    whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
    instagramUrl: "https://www.instagram.com/duotekit/",
    facebookUrl: "https://www.facebook.com/people/Duotek-Information-Technologies-LLC/61566528514041/",
    linkedinUrl: "https://www.linkedin.com/company/duotek-international/",
  },
  analyticsId: "G-VCD0B7H0G0",
  searchConsoleVerification: "cRvyJA8YIC-1PwGe5ktnxgXgvlj1OjWPJjN3kkDeWRs",
  enquiryKey: "c4aa15c7-6c6f-4710-814a-abb81bd245cd",
  careersKey: "7eef1108-e8cb-403d-8e43-e613b5bf992e",
} as const;

/** WhatsApp chat link whose first message names the service the visitor was reading about. */
export function whatsappUrlFor(topic: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello Duotek Group, I would like to ask about ${topic}.`)}`;
}

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services/" },
  { label: "Industries", href: "/industries/" },
  { label: "Software", href: "/software/" },
  { label: "About", href: "/about/" },
  { label: "Insights", href: "/insights/" },
  { label: "Careers", href: "/careers/" },
  { label: "Contact", href: "/contact/" },
];

export const companyDescription =
  "Duotek Group plans, installs and supports IT, ELV and custom software systems for businesses and connected properties in Dubai and across the UAE.";

export const processSteps = [
  { number: "01", title: "Consultation & site assessment", text: "Understand the operational brief, site conditions and existing infrastructure." },
  { number: "02", title: "Engineering design & planning", text: "Define a practical scope, pathways, equipment and sequence around project needs." },
  { number: "03", title: "Supply & installation", text: "Coordinate equipment and install the physical systems with organized workmanship." },
  { number: "04", title: "Configuration & testing", text: "Configure systems and verify the installation against the agreed project scope." },
  { number: "05", title: "Documentation & handover", text: "Provide useful records and hand over the completed systems to the customer." },
  { number: "06", title: "Maintenance & support", text: "Support the installed environment through maintenance and ongoing technical help." },
];

export const industries = [
  { slug: "corporate-offices", name: "Corporate offices", image: "/images/industry-office.webp", text: "Workplace networks, meeting spaces, access control and dependable user support.", solutions: ["IT networking", "Structured cabling", "IP telephony", "IT AMC"] },
  { slug: "healthcare", name: "Healthcare facilities", image: "/images/industry-healthcare.webp", text: "Connected clinical and administrative spaces need carefully planned networks and security systems.", solutions: ["IT networking", "CCTV", "Access control", "Business email"] },
  { slug: "logistics", name: "Warehouses & logistics", image: "/images/industry-logistics.webp", text: "Practical connectivity, surveillance coverage and communications across operational spaces.", solutions: ["Enterprise Wi-Fi", "CCTV", "Structured cabling", "IP telephony"] },
  { slug: "retail", name: "Retail", image: "/images/service-infrastructure-hero.webp", text: "Reliable point-of-sale connectivity, staff communication and security for customer-facing sites.", solutions: ["Networking", "CCTV", "Access control", "IT AMC"] },
  { slug: "commercial-buildings", name: "Commercial buildings", image: "/images/industry-commercial-building.webp", text: "Coordinate building systems and IT infrastructure across shared and tenant environments.", solutions: ["Structured cabling", "CCTV", "Access control", "Smart automation"] },
  { slug: "hospitality", name: "Hospitality", image: "/images/service-automation-v2.webp", text: "Guest-facing operations depend on connected networks, telephony and considered controls.", solutions: ["Enterprise Wi-Fi", "IP telephony", "CCTV", "Smart automation"] },
];

export const faqItems = [
  { question: "What IT and ELV services does Duotek Group provide?", answer: "Duotek Group supports IT AMC, enterprise networking, server installation, business email, structured cabling, network racks, IP telephony, 3CX, CCTV, access control and smart automation. The team also works on custom software and digital systems." },
  { question: "Does Duotek provide structured cabling in Dubai?", answer: "Yes. Duotek plans and installs Cat6 and Cat6A data and voice cabling, outlets, patch panels, labeling and project-specific verification for office fit-outs and commercial facilities." },
  { question: "What can an IT AMC include?", answer: "The scope can include preventive checks, user and device support, hardware and software troubleshooting, network assistance and service reporting. The actual scope is agreed around the customer’s environment." },
  { question: "Can IT and security systems be planned together?", answer: "Yes. Network infrastructure can be coordinated with compatible CCTV, access control and telephony requirements during planning, installation and configuration." },
  { question: "Which locations does Duotek Group serve?", answer: "Duotek Group is based in Dubai and serves businesses and connected properties in Dubai and across the United Arab Emirates, subject to project scope and location." },
  { question: "How can a business request a site assessment?", answer: "Use the consultation form or contact Duotek by phone, email or WhatsApp. Share the site location, project type and the systems under consideration so the team can understand the request." },
];
