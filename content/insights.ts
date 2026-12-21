type InsightParagraph = string | { before: string; linkText: string; href: string; after: string };
type InsightSection = { heading: string; paragraphs: InsightParagraph[] };
type Insight = {
  slug: string; category: string; seoTitle?: string; seoDescription?: string; title: string; description: string; readTime: string;
  sections: InsightSection[];
  image?: string; imageAlt?: string; publishedAt?: string; modifiedAt?: string;
  ctaTitle?: string; ctaDescription?: string; ctaHref?: string; ctaLabel?: string;
  ctaSecondaryHref?: string; ctaSecondaryLabel?: string;
  faqs?: Array<{ question: string; answer: string }>;
  references?: Array<{ title: string; url: string }>;
  relatedLinks?: Array<{ title: string; href: string }>;
};

export const insights: Insight[] = [
  {
    slug: "cat6-vs-cat6a-structured-cabling",
    category: "Structured cabling",
    title: "Cat6 or Cat6A: choosing structured cabling for a business fit-out",
    description: "A practical comparison of Cat6 and Cat6A cabling for office networks, commercial fit-outs and future capacity planning.",
    readTime: "5 min read",
    sections: [
      { heading: "Start with the planned network", paragraphs: ["Cat6 and Cat6A are copper Ethernet cabling categories used in structured networks. The right choice depends on the distance, application, equipment, pathway capacity and budget in a particular project.", "Cat6 supports 1 Gigabit Ethernet over the full 100 metre channel, and can support 10 Gigabit Ethernet over shorter distances depending on conditions. Cat6A is designed for 10 Gigabit Ethernet up to 100 metres when the complete channel is installed to specification."] },
      { heading: "What changes with Cat6A?", paragraphs: ["Cat6A typically has more stringent performance requirements and can be physically larger or less flexible than Cat6. That affects conduit fill, bend radius, termination and cable-management space, especially in dense pathways.", "A specification should consider the entire channel: cable, outlets, patch panels, patch cords, installation quality and test requirements. Category labels alone do not confirm that a finished link meets its intended performance."] },
      { heading: "Questions to ask during a fit-out", paragraphs: ["Confirm the applications, link lengths, expected equipment and available pathway space. Ask how outlets will be labeled, how the installed links will be verified, and what records will be handed over.", "For a Dubai office or commercial project, Duotek can review the site scope and discuss Cat6/Cat6A structured cabling, termination, labeling and project-specific testing requirements."] },
    ],
    relatedLinks: [
      { title: "Structured cabling in Dubai", href: "/elv-services/structured-cabling/" },
      { title: "Network rack installation and management", href: "/elv-services/network-racks/" },
    ],
  },
  {
    slug: "it-amc-scope-for-dubai-businesses",
    category: "Managed IT",
    seoTitle: "IT Annual Maintenance Contract Scope in Dubai",
    seoDescription: "What to define in an IT annual maintenance contract in Dubai: covered systems, preventive checks, reactive support, reporting and exclusions.",
    title: "What to define in an IT Annual Maintenance Contract",
    description: "Understand the systems, support tasks, preventive checks and reporting to clarify before an IT AMC begins.",
    readTime: "4 min read",
    ctaTitle: "Need an IT AMC for your Dubai business?",
    ctaDescription: "Review covered systems, preventive maintenance and support options, or request a site-scoped IT AMC proposal from Duotek Group.",
    ctaHref: "/contact/?service=IT%20AMC%20%E2%80%93%20Annual%20Maintenance%20Contract",
    ctaLabel: "Request an IT AMC quote",
    ctaSecondaryHref: "/it-services/it-amc/",
    ctaSecondaryLabel: "Explore IT AMC services in Dubai",
    sections: [
      {
        heading: "Define the environment",
        paragraphs: [
          "An IT AMC is a support arrangement, so its usefulness depends on a clear description of the environment it covers. List locations, users, devices, network equipment and business systems that are in scope.",
          {
            before: "Existing infrastructure, software subscriptions and support from other suppliers can affect how an AMC is planned. Record those dependencies before agreeing the service scope, or review ",
            linkText: "our IT AMC services in Dubai",
            href: "/it-services/it-amc/",
            after: " to see what Duotek covers across business networks, servers, email and workstations.",
          },
        ],
      },
      { heading: "Agree preventive and reactive work", paragraphs: ["Preventive maintenance can include scheduled health checks and reviews of covered systems. Reactive support covers troubleshooting when an issue is reported. The response channel, service hours, covered work and exclusions should be stated in the agreement.", "Avoid assuming that every AMC includes unlimited visits, replacement hardware, cybersecurity incident response or third-party license costs. Confirm what is included and how additional work is approved."] },
      { heading: "Plan useful service records", paragraphs: ["A maintenance record can document reported issues, work completed and recommendations. Regular records help a customer understand recurring problems and plan equipment or configuration changes.", "Duotek Group scopes IT AMC support around the customer's users and infrastructure. A site discussion helps establish what should be included."] },
    ],
    relatedLinks: [
      { title: "IT AMC services in Dubai", href: "/it-services/it-amc/" },
      { title: "Enterprise networking solutions", href: "/it-services/networking/" },
      { title: "Server installation and configuration", href: "/it-services/server-installation/" },
      { title: "Business email solutions", href: "/it-services/business-email/" },
    ],
  },
  {
    slug: "planning-a-maintainable-network-rack",
    category: "Network infrastructure",
    title: "Planning a network rack that remains maintainable",
    description: "Rack layout, service access, cable dressing, labeling and power considerations for commercial network rooms.",
    readTime: "4 min read",
    sections: [
      { heading: "Begin with equipment and access", paragraphs: ["Before selecting a cabinet, account for the switches, patch panels, routers, servers and power equipment that need to fit. Allow space for planned growth and the clearances needed to service the installed equipment.", "The rack location should support safe access, suitable ventilation and practical cable routes. Room conditions and building constraints should be checked at the site."] },
      { heading: "Make cable paths understandable", paragraphs: ["Separate and dress patching so that ports can be followed without disturbing unrelated connections. Labeling should be consistent between outlets, patch panels and the handover records.", "Plan vertical and horizontal cable management alongside rack units. Dense bundles, sharp bends and blocked service access make future changes harder."] },
      { heading: "Document the handover", paragraphs: ["A rack elevation, port schedule and equipment list give the customer a usable reference after installation. Include any relevant power distribution and network topology details within the agreed scope.", "Duotek provides network rack installation and management for commercial environments in Dubai and across the UAE."] },
    ],
    relatedLinks: [
      { title: "Network rack installation and management", href: "/elv-services/network-racks/" },
      { title: "Structured cabling in Dubai", href: "/elv-services/structured-cabling/" },
    ],
  },
  {
    slug: "benefits-of-3cx-ip-pbx-for-dubai-businesses",
    category: "Business telephony",
    title: "Benefits of 3CX IP PBX for Businesses in Dubai",
    description: "A 3CX IP PBX gives a business a software-based way to manage extensions and route calls across compatible phones and apps; the carrier and network shape its connection to public telephony.",
    readTime: "7 min read",
    image: "/images/service-telephony.webp",
    imageAlt: "Business IP telephone equipment used in a planned office communications system",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-15",
    sections: [
      { heading: "What is a 3CX IP PBX?", paragraphs: ["3CX is a software-based private branch exchange (PBX) used to manage an organization's telephone extensions and call handling. An IP PBX connects compatible phones and applications over an IP network, while a suitable SIP trunk or carrier service provides the connection to public telephone numbers.", "The exact features depend on the 3CX edition, licensing, deployment model, connected provider and current product capabilities. Businesses should confirm the current feature and licensing details against 3CX documentation before selecting a system."] },
      { heading: "How business IP telephony works", paragraphs: ["A typical installation brings together the PBX, user extensions, desk phones or softphone apps, the business LAN and a SIP trunk. Administrators configure how inbound numbers reach users or teams and which outbound calling rules apply. Network quality, power, internet availability and provider configuration all affect the user experience.", "A 3CX Web Client can provide browser-based communications functions, while compatible mobile and desktop apps or IP phones can serve different work patterns. Availability and feature sets can vary by version and configuration."] },
      { heading: "Centralized calls across office and remote teams", paragraphs: ["A centrally managed call plan can bring extensions, business-hour routing, ring groups, queues, voicemail and supported digital reception functions into one administration environment. This helps a business define how callers reach the right team and how calls are handled when staff are unavailable.", "Remote use needs deliberate planning. Confirm secure access, supported client methods, connectivity, identity controls and the organization's policies before enabling off-site extensions. Do not expose PBX management interfaces or services without an appropriate security design."] },
      { heading: "Scaling and integration with the business network", paragraphs: ["An IP PBX can be planned around the number of users, locations, concurrent calls, phone models and call flows in scope. Changes may include additional extensions or routing updates, but capacity, licensing, carrier terms and infrastructure requirements should be reviewed as the organization grows.", "Existing switches, structured cabling, VLANs, firewalls, Wi-Fi, UPS capacity and internet links may all be relevant. The network should be assessed for voice traffic handling, resilience and security. 3CX's firewall guidance describes specific network requirements that vary by deployment; the system administrator should validate the current guidance for the chosen topology."] },
      { heading: "Deployment considerations and costs", paragraphs: ["Implementation costs are influenced by the selected 3CX licensing and hosting arrangement, user and call capacity, phones or headsets, SIP trunk services, number porting, network remediation, integrations, configuration, testing, training and ongoing support. A site-specific scope is needed to compare options fairly; no single price or savings figure applies to every business.", "A practical project plan confirms the call flows, operating hours, extensions, public numbers, emergency calling arrangements, supported devices, hosting responsibility, backup and recovery expectations, security controls, handover documentation and support ownership before cutover."] },
      { heading: "UAE telephony and regulatory context", paragraphs: ["In the UAE, voice and video calling over IP is subject to TDRA's regulatory framework. Businesses should confirm that public telephone connectivity and any VoIP service are provided by a licensed UAE telecommunications provider or through an authorized arrangement, and should seek current guidance from their carrier or qualified adviser for their exact use case. Installing IP telephony equipment in a private network is distinct from independently providing a regulated public VoIP service.", "Duotek Group plans and configures business IP telephony and 3CX-related infrastructure as part of its IT and ELV capabilities. Carrier service, number allocation, licensing and regulatory approvals must be confirmed with the relevant provider and authority where applicable."] },
    ],
    faqs: [
      { question: "Can a 3CX IP PBX support office and remote users?", answer: "Compatible deployments can support desk phones and client applications for office or remote use. Connectivity, security, licensing and the selected configuration determine what is suitable." },
      { question: "Does 3CX include a telephone number or SIP trunk?", answer: "The PBX software does not by itself provide a public telephone number or carrier service. A suitable licensed telecommunications provider supplies connectivity and numbers under its terms." },
      { question: "Can 3CX connect with an existing business network?", answer: "It can be planned to use the existing LAN where the switches, cabling, firewall, internet and security design meet the deployment requirements. A network readiness review helps identify changes." },
      { question: "What affects the cost of a 3CX deployment in Dubai?", answer: "Licensing and hosting, user and call capacity, phones, carrier services, number porting, network changes, configuration, training and support all influence the project scope." },
      { question: "What should UAE businesses check before enabling IP calls?", answer: "Confirm the public telephony arrangement with a licensed provider and check current TDRA requirements for the specific service. Regulatory treatment depends on how the service is provided and used." },
    ],
    references: [
      { title: "3CX Web Client user manual", url: "https://www.3cx.com/user-manual/web-client/" },
      { title: "3CX firewall and router configuration", url: "https://www.3cx.com/docs/manual/firewall-router-configuration/" },
      { title: "3CX SIP trunk configuration", url: "https://www.3cx.com/docs/manual/sip-trunks/" },
      { title: "TDRA internet guidelines and VoIP policy", url: "https://tdra.gov.ae/en/About/tdra-sectors/information-and-digital-government/departments/policy-and-programs-department/internet-guidelines" },
      { title: "TDRA VoIP frequently asked questions", url: "https://tdra.gov.ae/en/FAQs?QuestionID=%7B31AB3BDE-26BC-4A19-9E5E-F55B592DBCD8%7D&TopicID=%7BF849358B-23C4-4F52-97F7-A9C909894543%7D" },
    ],
    relatedLinks: [
      { title: "3CX IP PBX solutions", href: "/elv-services/3cx/" },
      { title: "Business IP telephony", href: "/elv-services/ip-telephony/" },
      { title: "Enterprise networking", href: "/it-services/networking/" },
      { title: "Choosing a 3CX implementation partner in Dubai", href: "/insights/choosing-a-3cx-implementation-partner-in-dubai/" },
    ],
  },
  {
    slug: "choosing-a-3cx-implementation-partner-in-dubai",
    category: "Telephony planning",
    title: "Choosing a 3CX Implementation Partner in Dubai",
    description: "A suitable 3CX implementation provider starts with business call flows and network readiness, then plans carrier dependencies, configuration, testing, training and ongoing support.",
    readTime: "6 min read",
    image: "/images/telephony-options/telephony-03.webp",
    imageAlt: "Office IP telephony hardware prepared for business system configuration",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-15",
    sections: [
      { heading: "Start with the business telephone requirements", paragraphs: ["Choose an implementation provider by how well it can translate the business's call requirements into a tested and supportable system. Before discussing products, document locations, user groups, public numbers, operating hours, call volumes, remote-work needs, existing phone services and essential integrations.", "A provider should explain what is included, what depends on the telecommunications carrier and what requires separate licensing or third-party services. Ask for assumptions and exclusions in writing rather than relying on a feature list alone."] },
      { heading: "Check network readiness before deployment", paragraphs: ["Voice services depend on reliable network paths. The assessment should consider switching, cabling, VLAN design where appropriate, firewall rules, internet capacity, latency and jitter, power protection, remote access and the physical placement of phones or SBC equipment where relevant.", "Ask how the provider will verify the network and document any prerequisites. 3CX's official firewall guide describes different port and topology needs by deployment model; the chosen configuration should follow the current vendor guidance and the carrier's requirements."] },
      { heading: "Plan call flows and supported infrastructure", paragraphs: ["A clear design defines how each inbound number is routed, how teams receive calls, what happens outside business hours and how queues or ring groups are administered. It should also account for desk phones, headsets, supported apps, extension naming, voicemail and any required announcement or recording policies.", "Confirm the SIP trunk provider, number ownership and porting responsibilities. UAE public telephony and VoIP services should be arranged through an appropriately licensed provider or authorized arrangement; confirm current requirements with the selected carrier and TDRA where needed."] },
      { heading: "Configuration, testing and cutover", paragraphs: ["A good implementation plan defines configuration ownership, test cases and a rollback approach before a live cutover. Testing can cover inbound and outbound calls, call routing, queues, voicemail, business-hour schedules, supported devices, remote clients and behavior during internet or power disruption, within the agreed scope.", "The provider should agree the cutover window with the business and carrier, verify number routing, capture outstanding issues and confirm who will handle post-cutover support. Do not assume that a successful login proves every call scenario works."] },
      { heading: "Staff onboarding, documentation and ongoing support", paragraphs: ["Administrators and staff need practical guidance that matches their roles: signing in, handling calls, using supported clients, changing availability and contacting support. A handover should identify the system topology, extension and call-flow configuration, carrier dependencies, backup responsibilities and escalation contacts without exposing credentials in shared documentation.", "Clarify maintenance scope, software and license responsibilities, change approval, support hours, escalation routes and how configuration changes are recorded. These details make later administration more predictable."] },
      { heading: "What to ask a Dubai implementation provider", paragraphs: ["Ask for a site-specific design, a network readiness summary, a carrier dependency list, a test and cutover plan, a handover outline and a written support scope. Check the provider's relevant installation and network capabilities against the work you actually need.", "Duotek Group provides IT and ELV infrastructure services in Dubai and across the UAE, including 3CX IP PBX solutions, business IP telephony and enterprise networking. The team can discuss deployment requirements and related infrastructure; no specific 3CX partner certification is claimed here."] },
    ],
    faqs: [
      { question: "What should a 3CX implementation proposal include?", answer: "Look for the deployment model, licensing assumptions, network prerequisites, user and call-flow scope, carrier dependencies, testing, cutover, training, handover and ongoing support responsibilities." },
      { question: "Should the network be checked before installing 3CX?", answer: "Yes. Switching, cabling, firewall, internet quality, power and remote access can affect voice service. Identify and agree required network changes before cutover." },
      { question: "Who supplies UAE telephone numbers and public calling?", answer: "A licensed telecommunications provider or authorized arrangement supplies the public telephone connectivity and numbers. Confirm the specific service and regulatory requirements with the carrier." },
      { question: "Does Duotek claim 3CX partner certification?", answer: "No specific 3CX partner certification is claimed in this article. Duotek's confirmed related capabilities include 3CX IP PBX solutions, IP telephony and enterprise networking services." },
      { question: "What should happen after a 3CX system goes live?", answer: "The business should receive agreed handover documentation, user and administrator onboarding, support contacts and a clear process for maintenance and future configuration changes." },
    ],
    references: [
      { title: "3CX firewall and router configuration", url: "https://www.3cx.com/docs/manual/firewall-router-configuration/" },
      { title: "3CX SIP trunk configuration", url: "https://www.3cx.com/docs/manual/sip-trunks/" },
      { title: "3CX call queues and ring groups", url: "https://www.3cx.com/docs/manual/call-center-queues/" },
      { title: "TDRA internet guidelines and VoIP policy", url: "https://tdra.gov.ae/en/About/tdra-sectors/information-and-digital-government/departments/policy-and-programs-department/internet-guidelines" },
      { title: "TDRA VoIP frequently asked questions", url: "https://tdra.gov.ae/en/FAQs?QuestionID=%7B31AB3BDE-26BC-4A19-9E5E-F55B592DBCD8%7D&TopicID=%7BF849358B-23C4-4F52-97F7-A9C909894543%7D" },
    ],
    relatedLinks: [
      { title: "3CX IP PBX solutions", href: "/elv-services/3cx/" },
      { title: "Business IP telephony", href: "/elv-services/ip-telephony/" },
      { title: "Enterprise networking", href: "/it-services/networking/" },
      { title: "Benefits of 3CX IP PBX for Dubai businesses", href: "/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/" },
    ],
  },
];
