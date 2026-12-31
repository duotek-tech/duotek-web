import { carePlanPriceSummary } from "./care-plans";
import { navigationServices } from "./navigation-services";
import { allServicesCatalog } from "./services";

const servicePaths: Record<string, string> = {
  A: "/it-services/it-amc/",
  B: "/elv-services/structured-cabling/",
  C: "/elv-services/network-racks/",
  D: "/elv-services/ip-telephony/",
  E: "/elv-services/3cx/",
  F: "/elv-services/cctv/",
  G: "/elv-services/access-control/",
  H: "/elv-services/smart-automation/",
  I: "/it-services/server-installation/",
  J: "/it-services/business-email/",
  K: "/it-services/networking/",
};

const serviceVisuals: Record<string, { image: string; alt: string }> = {
  A: { image: "/images/service-amc-v2.webp", alt: "Network equipment in a maintained enterprise IT environment" },
  B: { image: "/images/service-cabling.webp", alt: "Organized structured cabling and network cabinet installation" },
  C: { image: "/images/service-infrastructure-hero.webp", alt: "Network racks installed in a commercial infrastructure room" },
  D: { image: "/images/service-telephony.webp", alt: "Business IP phone equipment for office communications" },
  E: { image: "/images/telephony-options/telephony-03.webp", alt: "IP telephony equipment in an office setting" },
  F: { image: "/images/service-security-v2.webp", alt: "Commercial CCTV and security monitoring environment" },
  G: { image: "/images/service-security.webp", alt: "Electronic access and security technology" },
  H: { image: "/images/service-automation-v2.webp", alt: "Lighting and smart building controls in an interior" },
  I: { image: "/images/service-amc.webp", alt: "Server infrastructure being configured in a business environment" },
  J: { image: "/images/service-cloud.webp", alt: "Business email and cloud collaboration environment" },
  K: { image: "/images/industry-logistics.webp", alt: "Commercial network infrastructure supporting a facility" },
};

const serviceSecondaryVisuals: Record<string, { secondaryImage: string; secondaryAlt: string; secondaryCaption?: string }> = {
  A: { secondaryImage: "/images/service-infrastructure-hero.webp", secondaryAlt: "A separate view of commercial server infrastructure" },
  B: { secondaryImage: "/images/work-labelled-patch-panels.webp", secondaryAlt: "Patch panels with printed labels and white network cables in a rack", secondaryCaption: "Labelled patch panels from one of our jobs." },
  C: { secondaryImage: "/images/work-switches-patch-panels.webp", secondaryAlt: "Rack with two network switches, three patch panels and cable managers", secondaryCaption: "A rack from one of our jobs, with patch panels, switches and cable managers." },
  D: { secondaryImage: "/images/telephony-options/telephony-03.webp", secondaryAlt: "Business communication equipment" },
  E: { secondaryImage: "/images/service-telephony.webp", secondaryAlt: "Office IP telephony system" },
  F: { secondaryImage: "/images/industry-commercial-building.webp", secondaryAlt: "Commercial premises for surveillance planning" },
  G: { secondaryImage: "/images/service-cabling.webp", secondaryAlt: "Building infrastructure coordinated with access systems" },
  H: { secondaryImage: "/images/industry-office.webp", secondaryAlt: "Office environment for smart control planning" },
  I: { secondaryImage: "/images/service-amc-v2.webp", secondaryAlt: "Enterprise infrastructure in a managed IT environment" },
  J: { secondaryImage: "/images/service-software.webp", secondaryAlt: "Business software and cloud workspace" },
  K: { secondaryImage: "/images/work-switches-patch-panels.webp", secondaryAlt: "Two network switches connected to patch panels in a rack", secondaryCaption: "Switches and patch panels from one of our jobs." },
};

const serviceFaqs: Record<string, Array<{ question: string; answer: string }>> = {
  A: [
    { question: "What does a Duotek IT AMC cover?", answer: "Coverage is agreed in writing around your site and can include desktops, laptops, printers, user accounts, enterprise networking and Wi-Fi, servers, Microsoft 365 or Google Workspace business email, and structured cabling or network rack checks. Replacement hardware and third-party software licenses are excluded unless specified in the agreement." },
    { question: "How much does an IT AMC cost in Dubai?", answer: `Duotek's indicative prices are ${carePlanPriceSummary("A")}. VAT applies where applicable. The final price is confirmed after a site review and depends on your users, computers, servers, network devices, locations and number of visits.` },
    { question: "What is not included in an IT AMC?", answer: "Licenses, subscriptions, hardware, call charges and new installations are quoted separately. The agreement lists what is covered and what is not, so you can check it before you sign." },
    { question: "Can an IT AMC include CCTV, access control or other ELV systems?", answer: "Yes, where agreed in the contract scope. Because Duotek also delivers CCTV surveillance, access control, IP telephony, 3CX and structured cabling, maintenance for compatible ELV systems can be coordinated alongside your IT AMC." },
    { question: "What is the typical IT AMC contract length?", answer: "An IT AMC is structured as an annual maintenance agreement, with term, renewal and scope adjustments confirmed in the written contract around your business needs." },
    { question: "How do onsite visits, remote support and response times work?", answer: "Support combines remote troubleshooting and onsite engineer visits when physical work is required, alongside scheduled preventive checks. Support hours, response arrangements and visit frequency are confirmed in the written agreement." },
  ],
  B: [
    { question: "How do I choose between Cat6 and Cat6A?", answer: "Consider the applications, link lengths, connected equipment, pathway space and future capacity. The complete channel should be specified and verified as a system." },
    { question: "Are outlets and patch panels labeled and tested?", answer: "Yes. We label outlets and patch panel ports, and test the installed cable links with a Fluke tester before handover." },
    { question: "What affects the cost of structured cabling in Dubai?", answer: "The main factors are the number of network points, the cable category, cable lengths, ceiling and floor access, cable pathways, building working-hour rules, and the testing and records required. A floor plan or site survey is needed for an accurate quotation." },
    { question: "How many network points does an office need?", answer: "Count desks, phones, printers, meeting rooms, Wi-Fi access points, CCTV cameras and access control devices, then allow spare capacity for growth. The final number is confirmed against the floor plan." },
    { question: "When should cabling be planned during an office fit-out?", answer: "Before ceilings, walls and floors are closed. Early planning helps coordinate cable routes with electrical, air-conditioning and furniture layouts, and reduces rework." },
    { question: "Can you repair or reorganize existing network cabling?", answer: "Yes. Existing cabling can be inspected, tested, relabeled and corrected. The survey helps decide which cables can stay and which should be replaced." },
    { question: "What is provided when the cabling work is complete?", answer: "You receive labeled outlets and patch panels, Fluke test results for the installed cable links, and the project records agreed in your quotation." },
    { question: "Can the same cabling support CCTV, Wi-Fi and access control?", answer: "Yes. IP cameras, Wi-Fi access points and many door readers use the same type of network cabling, and Power over Ethernet can power them through the cable. Count these points in the design so the patch panels and switches have enough room." },
    { question: "Is there a warranty on structured cabling work?", answer: "Active components we supply, such as network switches, come with a warranty. Cables, outlets and patch panels are passive components. Ask us for the exact terms before you approve the quotation." },
  ],
  C: [
    { question: "What size network rack does a site need?", answer: "Rack size depends on equipment units, patching, power distribution, cable management, ventilation and room clearances. A site review helps establish capacity." },
    { question: "Can an existing network rack be reorganized?", answer: "Existing cabinets can be reviewed for equipment layout, cable dressing, labels and access before cleanup or changes are agreed." },
  ],
  D: [
    { question: "Can IP telephony support staff working remotely?", answer: "Compatible systems can be configured with remote extensions or softphone clients when the network, security and service requirements support them." },
    { question: "Can call routing be changed for different business hours?", answer: "Call flows, extensions, hunt groups, voicemail and operating schedules can be configured within the selected system scope." },
    { question: "Are IP phones legal in the UAE?", answer: "Yes. Offices can use IP phones, but internet calling services must come from a telecom provider licensed by TDRA, the UAE telecom regulator, or be approved by TDRA. Confirm your setup with your telecom provider before you order." },
    { question: "Can we keep our current phone number?", answer: "Often, yes. Ask your telecom provider if your number can move to an IP phone line. If you are changing between Etisalat and du, TDRA's fixed number portability service lets a business keep its landline number." },
    { question: "What happens to our phones if the internet goes down?", answer: "With an on-site system, calls between office phones can continue. Outside calls depend on how your phone lines are delivered. A backup internet link or call forwarding to mobiles can be planned before installation." },
    { question: "Do IP phones need new cabling?", answer: "Not always. IP phones use the same network cabling as computers, and many models let a computer share the same network point. We check the existing points and switches first, including whether the switches can power the phones." },
    { question: "How much does IP phone installation cost in Dubai?", answer: "Duotek's IP phone installation is AED 2,500 for 6 IP phones, with the phones included. We handle phone setup and extensions, SIP and 3CX configuration, call routing and testing. VAT applies where applicable. For other offices, the price depends on the number of users, the phones you choose, the phone system and its licenses, the lines from your telecom provider, and any network changes." },
    { question: "What is the difference between a PABX, IP telephony and 3CX?", answer: "A PABX is the system that connects calls inside a company and to outside lines. IP telephony means the calls travel over the computer network. 3CX is one brand of software-based phone system that works this way." },
  ],
  E: [
    { question: "Can 3CX be hosted on-site or in the cloud?", answer: "Deployment options depend on the organization's hosting, licensing, connectivity and support requirements. These are reviewed before implementation." },
    { question: "Can 3CX include queues and a digital receptionist?", answer: "Compatible 3CX configurations can include IVR, ring groups, queues, business-hour routing and desktop or mobile softphones." },
  ],
  F: [
    { question: "How much does CCTV installation cost in Dubai?", answer: "It depends on the number and type of cameras, the cable routes, how many days of recording you want to keep, and whether existing cabling can be reused. Send us a floor plan or a few photos to start a quotation." },
    { question: "How are CCTV camera positions selected?", answer: "Planning considers entrances, areas of interest, viewing angles, lighting, cabling routes and the operational purpose of each camera." },
    { question: "Can the system include recording and remote viewing?", answer: "The agreed setup can include recorder configuration, storage sizing, playback and authorized remote access, subject to the selected equipment and site requirements." },
    { question: "How many days of recording can we keep?", answer: "It depends on the number of cameras, the picture quality, whether they record all day or only on movement, and the size of the storage. Tell us how many days you need and we will size the recorder to match." },
    { question: "Can you use the cameras and cables we already have?", answer: "Often, yes. We check the cameras, cabling and recorder first, then tell you what can stay and what should be replaced." },
    { question: "Do you maintain CCTV systems?", answer: "Yes. We offer preventive maintenance visits and troubleshooting for CCTV systems, and CCTV can be added to an IT AMC where this is agreed in the scope." },
  ],
  G: [
    { question: "What access credentials can a system use?", answer: "Depending on the selected readers and controllers, credentials can include cards, PINs or supported biometric methods. Door hardware and permissions are scoped per site." },
    { question: "Can access control be planned alongside CCTV?", answer: "Compatible access and surveillance requirements can be coordinated during site planning, including locations, network connectivity and operating needs." },
  ],
  H: [
    { question: "Which controls can smart automation bring together?", answer: "The scope may include compatible lighting, climate, blinds, sensors and control interfaces for selected rooms or operating scenes." },
    { question: "Can existing automation be adjusted?", answer: "Existing devices and control protocols can be reviewed first. Changes depend on compatibility, condition and the intended operation." },
  ],
  I: [
    { question: "What is covered in server installation?", answer: "A project can include hardware placement, operating-system setup, identity or directory services, storage, network settings and backup configuration as agreed." },
    { question: "Does server deployment include backup planning?", answer: "Backup requirements can be reviewed alongside workloads, retention, storage, recovery objectives and the customer's existing systems." },
  ],
  J: [
    { question: "Can business email move to Microsoft 365 or Google Workspace?", answer: "Migration planning can cover mailboxes, domains, DNS records, client setup and user guidance, depending on the current provider and data requirements." },
    { question: "Which domain records are needed for business email?", answer: "MX and provider-required authentication records such as SPF, DKIM and DMARC may be configured and checked as part of the agreed email setup." },
  ],
  K: [
    { question: "Can an office network include wired and wireless access?", answer: "Planning can cover switches, access points, cabling, coverage, capacity and user requirements across the site." },
    { question: "Can staff, voice and CCTV traffic be separated?", answer: "Network segmentation can be planned using supported VLANs and security policies, subject to the equipment and the customer's operational requirements." },
  ],
};

/** Details that help us answer an enquiry in one go, shown beside the form on each service page. */
const enquiryDetails: Record<string, string[]> = {
  A: ["Number of users and computers", "Any servers, firewall or Microsoft 365", "Your office location"],
  B: ["Number of network points, or a floor plan", "New fit-out or an existing office", "Your location and target date"],
  C: ["The equipment that goes in the rack", "New rack, or one to clean up", "Your location and room size"],
  D: ["Number of phone users", "Your current phone system and provider", "Office only, or remote staff too"],
  E: ["Number of extensions", "New 3CX system, or one you already use", "Any menus or call queues you need"],
  F: ["The areas to cover, indoor or outdoor", "Your type of business", "New system, or cameras you already have"],
  G: ["Number of doors", "Card, PIN, fingerprint or face", "Your location and type of building"],
  H: ["Home or office", "What you want to control", "New fit-out, or a finished space"],
  I: ["What the server is for", "Number of users", "New server, or a replacement"],
  J: ["Number of mailboxes", "Your current email provider", "Your company domain name"],
  K: ["Number of users and office size", "The problem you want to fix", "One site or several"],
};

const detail: Record<string, { seoTitle: string; seoDescription: string; heroLabel: string; title: string; description: string; intro: string; needs: string[]; deliverables: string[]; benefit: string }> = {
  A: {
    seoTitle: "IT AMC Services in Dubai: Remote & Onsite Support",
    seoDescription: "IT AMC plans for Dubai offices from AED 250/month: remote help, scheduled onsite visits and a clear service scope. Request a quote for your site.",
    heroLabel: "IT Services · AMC",
    title: "IT AMC Services in Dubai",
    description: "One yearly contract for your computers, network, servers and email. Remote help when something breaks, scheduled onsite visits across the UAE, and plans from AED 250 a month.",
    intro: "An IT Annual Maintenance Contract (IT AMC) gives businesses in Dubai and across the UAE structured preventive maintenance and ongoing technical support under one agreed scope. Duotek supports corporate offices, healthcare facilities, warehouses and logistics sites, retail locations, commercial buildings and hospitality environments—covering user devices alongside enterprise networking, servers, business email and structured cabling.",
    needs: [
      "Corporate offices, healthcare facilities, warehouses, retail or hospitality sites needing reliable IT upkeep",
      "Recurring workstation, printer, Wi-Fi, business email or server issues disrupting staff",
      "Ad-hoc break-fix support with unclear ownership across IT and cabling vendors",
      "Need for scheduled preventive checks, documented service records and a clear support scope",
    ],
    deliverables: [
      "Remote helpdesk and troubleshooting during agreed support hours, with response arrangements confirmed in the written AMC",
      "Onsite engineer visits in Dubai and across the UAE when physical troubleshooting, hardware checks or network work is required",
      "Scheduled preventive maintenance visits covering network health, server status, backups, racks and workstations as agreed in scope",
      "Monthly written reports with Standard and Premium Care, covering resolved issues, equipment health and practical recommendations",
      "Defined coverage across desktops, networking, servers, Microsoft 365 / Google Workspace and structured cabling (hardware spares and third-party licenses confirmed per agreement)",
    ],
    benefit: "Designed for corporate offices, healthcare facilities, warehouses and logistics teams, retail stores, commercial buildings and hospitality operators seeking accountable IT maintenance under one written scope.",
  },
  B: { seoTitle: "Structured Cabling Company in Dubai: Cat6 & Cat6A", seoDescription: "Planning an office fit-out or fixing messy cabling? See what our Cat6 and Cat6A installation includes, what affects the cost, and when to plan the work.", heroLabel: "ELV Services · Cabling", title: "Structured cabling in Dubai", description: "Get network points that are labeled, organized and easier to extend later. We install Cat6 and Cat6A for new fit-outs, and can inspect and correct cabling you already have.", intro: "Duotek is a structured cabling company in Dubai, planning and installing Cat6 and Cat6A data and voice cabling for offices, fit-outs and commercial buildings. We handle the full installation, from network points and patch panels to labeling and project-specific testing, and we can inspect and correct existing network cabling.", needs: ["New office fit-out or building handover", "Unlabeled outlets and patch panels", "Moves, adds or changes to network points", "Existing cabling that needs inspection or rectification"], deliverables: ["Cat6/Cat6A data and voice runs", "RJ45 outlets, faceplates and keystone terminations", "Patch panel installation and cable dressing", "Labels and Fluke test results"], benefit: "Consistent labeling and organized termination make the physical network easier to understand, maintain and extend." },
  C: { seoTitle: "Network Rack Installation and Clean-Up in Dubai", seoDescription: "Need a new network rack, or an old one put in order? See how we handle layout, cable management, port labeling and power, then ask for a site review.", heroLabel: "ELV Services · Network racks", title: "Network rack installation and management", description: "Make later changes simpler with clear labels, tidy cables and room to reach the equipment. We install new racks and reorganize crowded ones for businesses in Dubai.", intro: "A well-planned rack supports safe access and clearer maintenance. Duotek installs and organizes wall-mounted or floor-standing cabinets around equipment, cable routes, power distribution and available space.", needs: ["A new server or communications room", "Crowded racks and difficult maintenance access", "Unlabeled or untidy patching", "Equipment changes or a rack relocation"], deliverables: ["Rack layout and cabinet installation", "Mounting of switches, routers and patch panels", "Cable management and port labeling", "PDU placement and rack documentation"], benefit: "A documented, serviceable rack helps teams identify connections and work around installed equipment more confidently." },
  D: { seoTitle: "IP Telephony and Phone Solutions in Dubai", seoDescription: "Setting up office phones or reviewing an old PBX? See what we configure, from desk phones and extensions to call routing, voicemail and remote staff.", heroLabel: "ELV Services · IP telephony", title: "IP telephony for business teams", description: "Make sure calls reach the right person, whether staff are in the office or working remotely. We set up desk phones, extensions, call routing and voicemail for teams in Dubai.", intro: "IP telephony carries business calls over a managed network. Duotek configures compatible desk phones, extensions, SIP connectivity and call handling to fit the way a team receives and routes calls.", needs: ["A phone system for a new office", "Changing extension or call-routing requirements", "Remote staff needing business calling", "A legacy PBX that needs review"], deliverables: ["IP phone deployment and extension setup", "SIP trunk and dial-plan configuration", "Call routing, hunt groups and IVR", "Voicemail and remote extension setup"], benefit: "A clearly configured phone system makes call flows easier for staff to use and administrators to maintain." },
  E: { seoTitle: "3CX Phone System Setup and Support in the UAE", seoDescription: "3CX support plans from AED 250/month, plus setup on-site or in the cloud with call queues, IVR and mobile apps. See plans and request a quote.", heroLabel: "ELV Services · 3CX", title: "3CX IP PBX solutions in the UAE", description: "Give office and remote staff one phone system, with call queues, a digital receptionist and mobile apps. We handle setup, and support plans start from AED 250 a month.", intro: "Duotek supports 3CX installations for organizations looking to manage office and remote calling through an IP PBX. Deployment options, licensing and integrations depend on the project requirements.", needs: ["A centralized business phone platform", "Extensions for on-site and remote teams", "Call queues or a digital receptionist", "A PBX upgrade or configuration review"], deliverables: ["3CX deployment and extension management", "SIP trunk and compatible phone provisioning", "IVR, ring groups and business-hour routing", "Desktop and mobile softphone configuration"], benefit: "A single, planned call flow gives teams and administrators a clearer view of how calls are handled." },
  F: { seoTitle: "CCTV Surveillance Systems for Dubai Businesses", seoDescription: "Cover entrances and blind spots with cameras, recording and remote viewing planned around your premises. See what installation and maintenance can include.", heroLabel: "ELV Services · CCTV", title: "CCTV surveillance systems in Dubai", description: "See the entrances and work areas that matter to you, live or in recordings. We plan camera positions and storage around your site, then set up secure viewing on your phone or PC.", intro: "A useful CCTV system starts with the areas and events a business needs to observe. Duotek coordinates camera locations, network connectivity, recording storage and access to the system within the project scope.", needs: ["Coverage gaps at entrances or work areas", "New premises or fit-out requirements", "Existing camera or recorder issues", "A need to review storage and remote access"], deliverables: ["Camera position and field-of-view planning", "IP cameras, cabling and PoE connectivity", "NVR configuration and storage sizing", "Recording, playback and authorized remote-view setup"], benefit: "Planning camera views and recording needs together can make the installed system more useful for day-to-day review." },
  G: { seoTitle: "Access Control Systems in Dubai", seoDescription: "Decide who can enter your office or server room, and when. Choose card, PIN, fingerprint or face recognition, and see what installation includes.", heroLabel: "ELV Services · Access control", title: "Access control systems for commercial premises", description: "Decide who can open each door, and when. We install card, PIN, fingerprint and face recognition systems for offices and buildings in Dubai, and set up permissions for staff and visitors.", intro: "Access control manages entry according to a site's doors, users and operating routines. Duotek installs compatible readers, controllers and door hardware, then configures credentials and access rules around the agreed requirements.", needs: ["Controlled access to offices or server rooms", "Credential changes for staff and visitors", "A new fit-out requiring secured doors", "Integration planning alongside CCTV"], deliverables: ["Reader, controller and door hardware coordination", "RFID, PIN or supported biometric terminals", "Credential enrollment and permission setup", "Time schedules, testing and handover"], benefit: "Clear permissions and a maintained access record help operators manage who can enter designated areas." },
  H: { seoTitle: "Smart Home and Office Automation in Dubai", seoDescription: "Bring lighting, AC, curtains and door locks together on a touch panel or app. See what we can set up in a new home or office, or adjust in an existing one.", heroLabel: "ELV Services · Smart automation", title: "Smart automation for connected spaces", description: "Control lighting, AC, blinds and door locks together instead of one by one. We set up scenes for homes and offices in Dubai, run from a touch panel or mobile app.", intro: "Smart automation connects selected controls around how a space is used. Duotek configures compatible lighting, climate, blind and control systems for the intended rooms and operating scenes.", needs: ["Lighting or climate controls across multiple areas", "A new home or executive-office fit-out", "A desire to coordinate supported devices", "Existing automation needing adjustments"], deliverables: ["Control and scene requirements review", "Compatible lighting, thermostat and blind control", "Touch panel or mobile application setup", "Testing and commissioning of agreed scenes"], benefit: "Purposeful scenes bring frequently used controls together while keeping manual operation understandable." },
  I: { seoTitle: "Server Installation and Setup Services in Dubai", seoDescription: "Installing or replacing an office server? See what setup can include, from Windows Server and user accounts to shared files, backups and restore testing.", heroLabel: "IT Services · Servers", title: "Server installation and configuration", description: "Keep shared files, user accounts and backups organized in one place. We set up physical or virtual servers for businesses in Dubai, and can test that your backups restore.", intro: "Server infrastructure supports shared files, identity and business applications. Duotek plans the hardware and core configuration around the organization’s user, storage, network and backup requirements.", needs: ["A new server or hardware refresh", "Centralized user and device administration", "Shared storage and permissions", "A need to review backup and recovery"], deliverables: ["Rackmount or virtual server setup", "Operating-system installation and baseline configuration", "Directory, DNS, DHCP and file services as scoped", "Backup configuration and recovery checks"], benefit: "A documented server setup gives administrators a clearer foundation for routine maintenance and future changes." },
  J: { seoTitle: "Business Email Configuration & Support in Dubai", seoDescription: "Set up or move company email to Microsoft 365 or Google Workspace. We can handle mailboxes, domain records, migration and delivery issues. See the scope.", heroLabel: "IT Services · Email", title: "Business email solutions and configuration", description: "Use email on your own company domain, on staff phones and computers. We set up Microsoft 365 or Google Workspace for Dubai businesses, and can move the mailboxes you already have.", intro: "Business email combines hosted mailboxes with domain records and user configuration. Duotek assists with Microsoft 365 or Google Workspace deployment, mailbox setup and authentication records for the customer’s domain.", needs: ["A new domain or email platform", "Mailbox setup for staff and departments", "Migration from a previous provider", "Email deliverability or authentication issues"], deliverables: ["Tenant and mailbox configuration", "Domain and MX record setup", "SPF, DKIM and DMARC configuration where supported", "Client setup, migration planning and user guidance"], benefit: "Correctly configured domain records and accounts support more reliable business email administration." },
  K: { seoTitle: "Enterprise Networking and Office Wi-Fi in Dubai", seoDescription: "Unreliable Wi-Fi, a new office or sites to connect? See how we plan switches, access points, firewalls, VPNs and internet failover, with full documentation.", heroLabel: "IT Services · Networking", title: "Enterprise networking solutions in Dubai", description: "Fix unreliable Wi-Fi and get a network that is easier to understand and expand. We plan switches, firewalls and VPNs for offices across the UAE, and document how it all connects.", intro: "Business networking connects users, devices and sites. Duotek plans wired and wireless infrastructure, switching, routing and network security around the capacity and access requirements of the environment.", needs: ["Unreliable Wi-Fi or network coverage", "A new office or multi-area deployment", "Segmentation between voice, CCTV and staff traffic", "Internet failover or secure site connectivity"], deliverables: ["LAN/WAN and Wi-Fi planning", "Managed switches, routers and access points", "VLAN, firewall and VPN configuration as scoped", "Network documentation and topology records"], benefit: "A clearly planned network makes it easier to understand how devices connect and where future capacity may be needed." },
};

export const services = allServicesCatalog.map((service) => {
  const path = servicePaths[service.code];
  const additional = detail[service.code];
  const visual = serviceVisuals[service.code];
  const secondaryVisual = serviceSecondaryVisuals[service.code];
  const faqs = serviceFaqs[service.code];
  const enquiry = enquiryDetails[service.code];
  const navigationEntry = navigationServices.find((item) => item.path === path);
  if (!path || !additional || !visual || !secondaryVisual || !faqs || !enquiry || !navigationEntry) throw new Error(`Missing service page data for ${service.code}`);
  return { ...service, ...additional, ...visual, ...secondaryVisual, faqs, enquiryDetails: enquiry, enquiryName: navigationEntry.title, topic: navigationEntry.topic, path, slug: path.split("/").filter(Boolean).at(-1)! };
});

/** Services that are often planned together. A page without an entry shows the first three services of its group. */
export const relatedServiceCodes: Record<string, string[]> = {
  B: ["C", "K", "F", "G", "D", "E"],
  F: ["G", "B", "C"],
  G: ["F", "B", "C"],
  H: ["G", "F", "B"],
};

export type ServicePage = (typeof services)[number];
export const itServices = services.filter((service) => service.practice === "IT Services");
export const elvServices = services.filter((service) => service.practice === "ELV Systems");
export function serviceBySlug(slug: string) { return services.find((service) => service.slug === slug); }
