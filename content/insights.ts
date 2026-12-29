import { carePlanGroups, carePlanPriceSummary } from "./care-plans";
import { ipPhoneOffer } from "./service-guides";
import type { CompareTableData } from "@/components/ui/compare-table";

export type InsightParagraph = string | { before: string; linkText: string; href: string; after: string } | { list: string[]; ordered?: boolean } | { table: CompareTableData };
type InsightSection = { heading: string; paragraphs: InsightParagraph[] };
type Insight = {
  slug: string; category: string; seoTitle?: string; seoTitleAbsolute?: boolean; seoDescription?: string; title: string; description: string; readTime: string;
  sections: InsightSection[];
  image?: string; imageAlt?: string; publishedAt?: string; modifiedAt?: string;
  ctaTitle?: string; ctaDescription?: string; ctaHref?: string; ctaLabel?: string;
  ctaSecondaryHref?: string; ctaSecondaryLabel?: string;
  faqs?: Array<{ question: string; answer: string }>;
  references?: Array<{ title: string; url: string }>;
  relatedLinks?: Array<{ title: string; href: string }>;
  linkLabel?: string;
  /** The homepage grid has three columns, so keep the number of articles shown there a multiple of three. */
  hideOnHomepage?: boolean;
};

const aed = (amount: number) => `AED ${amount.toLocaleString("en-US")}`;
/** du Business SIP 10, from du.ae on 28 December 2026: AED 580 a month and AED 1,000 activation, before VAT. */
const duLineYear = 580 * 12 + 1000;
const threeCxCare = carePlanGroups.E.plans[1];
const threeCxCareYear = threeCxCare.price * 12;
/** 3CX price list, read 28 December 2026: Basic edition, 8 calls at the same time, USD 300 a year. 1 USD = AED 3.6725. */
const threeCxLicenseYear = Math.round((300 * 3.6725) / 100) * 100;
/** Rounded, because the license is converted from dollars. */
const threeCxFirstYear = Math.round((ipPhoneOffer.price + duLineYear + threeCxCareYear + threeCxLicenseYear) / 1000) * 1000;

export const insights: Insight[] = [
  {
    slug: "cat6-vs-cat6a-structured-cabling",
    category: "Structured cabling",
    seoTitle: "Cat6 or Cat6A Structured Cabling for Your Office?",
    seoDescription: "Cat6A supports 10 Gigabit up to 100 m; Cat6 only over shorter runs. Compare distance, cable size and pathway space, and see what to ask before a fit-out.",
    title: "Cat6 or Cat6A: choosing structured cabling for a business fit-out",
    description: "A practical comparison of Cat6 and Cat6A cabling for office networks, commercial fit-outs and future capacity planning.",
    readTime: "3 min read",
    image: "/images/service-cabling.webp",
    imageAlt: "Organized network cabling and patch panel",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-28",
    ctaTitle: "Planning a Cat6 or Cat6A cabling fit-out?",
    ctaDescription: "Discuss cable pathways, outlet counts, patch panel termination and verification requirements with Duotek Group.",
    ctaHref: "/contact/?service=Structured%20Cabling%20Solutions",
    ctaLabel: "Discuss structured cabling",
    sections: [
      { heading: "The quick answer", paragraphs: [
        "If your desks run at 1 Gigabit, Cat6 will do the job. If you want 10 Gigabit over a long run, you'll need Cat6A. Many offices use both, and that's fine.",
        { table: { name: "Cat6 and Cat6A compared", columns: ["Cat6", "Cat6A"], rows: [
          { label: "1 Gigabit", values: ["Up to 100 m", "Up to 100 m"] },
          { label: "10 Gigabit", values: ["Up to about 55 m in good conditions", "Up to 100 m"] },
          { label: "Rated for", values: ["250 MHz", "500 MHz"] },
          { label: "Cable size", values: ["Thinner, easier to bend", "Usually thicker, so it needs more room"] },
          { label: "Good for", values: ["Desks, phones and printers", "Wi-Fi access points and server links"] },
        ] } },
        "That 100 m is the whole path, not just the cable in your ceiling. You get about 90 m of fixed cable, plus 10 m for the patch cords at both ends.",
      ] },
      { heading: "When Cat6 is enough", paragraphs: [
        "Think about what's plugged in. Most office laptops, IP phones and printers connect at 1 Gigabit or less, so with Cat6A you'd be paying extra for speed they can't use. Is your longest run only 40 m? Then Cat6 may even carry 10 Gigabit, although you shouldn't count on it if your cables sit in tight bundles.",
      ] },
      { heading: "When we'd choose Cat6A", paragraphs: [
        { list: ["You're putting in Wi-Fi 6 or Wi-Fi 7 access points and want room to grow.", "You've got a server or storage that needs 10 Gigabit.", "You're staying 10 years and don't want to open the ceiling again.", "Your runs are longer than 55 m and you'll want 10 Gigabit on them."] },
        "You don't have to pick one for the whole floor. In a 20-person office, you could run Cat6A to 4 access points and the server, and Cat6 to everything else.",
      ] },
      { heading: "Check the space before you order", paragraphs: [
        "Cat6A is usually thicker. If your conduit was sized for Cat6, the new cables may not fit, and because they don't like sharp bends either, you'll need more room behind the patch panels in your rack. Ask your installer to check the routes first.",
        "And don't stop at the cable. If your outlets, patch panels or patch cords are only Cat6, you haven't got a Cat6A link.",
      ] },
      { heading: "What to ask before you sign", paragraphs: [
        { ordered: true, list: ["How long is our longest run?", "Will you test every link, and can we have the results?", "Will the label on the outlet match the label on the panel?", "Which parts have a warranty, and for how long?"] },
        { before: "We install both in Dubai and across the UAE. On our ", linkText: "structured cabling jobs", href: "/elv-services/structured-cabling/", after: ", we test each link with a Fluke tester and you get the results." },
        "Not sure which one you need? Send us your floor plan and the number of desks, and we'll tell you.",
      ] },
    ],
    relatedLinks: [
      { title: "Structured cabling in Dubai", href: "/elv-services/structured-cabling/" },
      { title: "Network rack installation and management", href: "/elv-services/network-racks/" },
    ],
  },
  {
    slug: "it-amc-scope-for-dubai-businesses",
    category: "Managed IT",
    seoTitle: "IT Annual Maintenance Contract in Dubai: What to Include",
    seoTitleAbsolute: true,
    seoDescription: "What to agree before you sign an IT AMC: covered systems, response times, preventive visits and exclusions, plus how to compare quotes on the same basis.",
    title: "What to define in an IT Annual Maintenance Contract",
    description: "Understand the systems, support tasks, preventive checks and reporting to clarify before an IT AMC begins.",
    readTime: "4 min read",
    image: "/images/service-amc-v2.webp",
    imageAlt: "Network and server racks in a business server room",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-25",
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
      { heading: "Agree IT AMC response times", paragraphs: ["A response time is how quickly the provider acknowledges an issue and starts work on it. It is not the same as a resolution time, which is how long the fix takes. Ask for both to be defined in the agreement, because a fast reply does not guarantee a fast repair.", "Set targets by business impact rather than using one figure for everything. A server failure or an office-wide internet outage needs a faster response than a single printer fault. Agree examples for each priority level, who decides the priority, and whether the target applies to remote support, an onsite visit or both.", "Check when the clock runs. Confirm whether targets apply only during support hours, and how evenings, weekends, public holidays and Ramadan working hours are handled. If you have sites in more than one emirate, ask whether onsite targets differ by location. Building access rules can also delay an engineer, so agree who arranges permits and passes.", "Finally, ask how response times are reported, how urgent issues are escalated, and what happens if a target is missed. For Duotek agreements, support hours and response arrangements are confirmed in the written contract."] },
      { heading: "Plan useful service records", paragraphs: ["A maintenance record can document reported issues, work completed and recommendations. Regular records help a customer understand recurring problems and plan equipment or configuration changes.", "Duotek Group scopes IT AMC support around the customer's users and infrastructure. A site discussion helps establish what should be included."] },
      {
        heading: "What an IT AMC costs in Dubai",
        paragraphs: [
          "The price depends mainly on the number of users and computers, how many onsite visits you want, and whether servers or a firewall are included. Two plans at the same price can cover very different work, so ask what the starting price includes.",
          {
            before: `As an example, Duotek's indicative prices are ${carePlanPriceSummary("A")}. VAT applies where applicable, and the final price is confirmed after a site review. You can `,
            linkText: "see what each IT Care plan includes",
            href: "/it-services/it-amc/#plans",
            after: ".",
          },
        ],
      },
      { heading: "How to compare IT AMC quotes", paragraphs: ["IT AMC quotes are only comparable when they cover the same scope. Send every provider the same list of users, workstations, servers, network devices, sites and required support hours. If providers work from different assumptions, the lowest total may simply include less.", "Then compare each quote line by line. Check the number of preventive visits, any limit on onsite callouts, remote support hours, response targets and the systems covered. Look for what is left out: spare parts, software licenses, cabling changes, after-hours work and new user setup may be charged separately. Ask for the rates that apply to this extra work.", "Put the prices on the same basis too. Confirm whether VAT is included, how payments are scheduled, and what happens to the price if you add users or devices during the year. Read the renewal, notice and cancellation terms before signing.", "Finally, ask who will do the work, whether any of it is subcontracted, and what a sample service report looks like. Confirm that your business keeps its administrator passwords, licenses and network documentation, and that the provider will support a handover if the contract ends.", "Duotek scopes IT AMC pricing around users, devices, locations, preventive visits and the support required."] },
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
    hideOnHomepage: true,
    category: "Network infrastructure",
    seoTitle: "How to Plan a Network Rack That's Easy to Maintain",
    seoDescription: "Before you buy a cabinet, check equipment space, service access, ventilation and cable routes. See which labels and handover records to ask for as well.",
    title: "Planning a network rack that remains maintainable",
    description: "Rack layout, service access, cable dressing, labeling and power considerations for commercial network rooms.",
    readTime: "3 min read",
    image: "/images/service-infrastructure-hero.webp",
    imageAlt: "Network racks installed in a commercial infrastructure room",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-28",
    ctaTitle: "Organizing or installing a commercial network rack?",
    ctaDescription: "Review rack sizing, cable management, port labeling and power distribution with Duotek Group.",
    ctaHref: "/contact/?service=Network%20Rack%20Installation%20%26%20Management",
    ctaLabel: "Discuss network racks",
    sections: [
      { heading: "Count what goes inside first", paragraphs: [
        "Racks are measured in U. 1U is about 4.4 cm of height, and most equipment is 1U or 2U. So before you buy, count. Here's an example for a 20-person office with 45 network points:",
        { table: { name: "Rack space for a 20-person office", columns: ["Space", "Why"], rows: [
          { label: "Patch panels", values: ["2U", "2 panels, 24 ports each"] },
          { label: "Switches", values: ["2U", "2 switches, 24 ports each"] },
          { label: "Cable managers", values: ["2U", "So you can still see the ports"] },
          { label: "Firewall or router", values: ["1U", "Your internet comes in here"] },
          { label: "Camera recorder", values: ["2U", "If your CCTV lives in the same rack"] },
          { label: "Server", values: ["2U", "Skip it if you're fully in the cloud"] },
          { label: "UPS", values: ["3U", "It's heavy, so it goes at the bottom"] },
          { label: "Total", values: ["14U", "A 22U rack leaves you 8U to grow"] },
        ] } },
        "Your equipment won't match this list exactly, so check the height of each item and the depth too, because a server that's too deep means you can't close the back door.",
      ] },
      { heading: "Pick the right place", paragraphs: [
        "You'll be standing in front of this rack on the day something breaks, probably with a laptop in one hand and a phone in the other, so make it easy to reach. Leave about 1 m in front. You'll want space behind it too.",
        { list: ["No store rooms. It'll disappear behind boxes, and you'll find out on the day your internet stops.", "Keep it away from water, pantries and AC drains.", "Check that the cooling stays on at night and over the weekend, because your equipment doesn't go home at 6 pm when you do.", "Give it its own power socket."] },
      ] },
      { heading: "Make the cables easy to follow", paragraphs: [
        "Try this. Can you follow 1 cable from the switch to the desk without pulling on the 44 others? If you can't, every small change you ask for later will take longer than it should.",
        { list: ["Use short patch cords, because a 3 m cord on a 30 cm gap is how the mess starts.", "Put a cable manager next to each panel.", "Use the same label on the outlet, on the panel and on your drawing, so that D12 is always D12.", "Pick 4 colors: data, phones, cameras and Wi-Fi."] },
        "And ask for Velcro. You'll want to move those cables one day, and tight plastic ties make that harder than it needs to be.",
      ] },
      { heading: "Ask for these at handover", paragraphs: [
        { ordered: true, list: ["A drawing that shows what's in each U.", "A port list: which port goes to which desk.", "The test results for your cables.", "The logins, given to a person you name.", "Photos of the finished rack, front and back."] },
        "Tape a copy of the port list inside the door. In 2 years, when nobody remembers which port feeds the meeting room, you'll be glad it's there.",
      ] },
      { heading: "Already got a messy rack?", paragraphs: [
        "You may not need a new one. Often it's enough to label what's live, take out the dead cables and patch everything again, which you should plan for after hours because your network will go off while it's done.",
        { before: "We do both, new racks and clean-ups, in Dubai and across the UAE. You'll find the details on our ", linkText: "network rack page", href: "/elv-services/network-racks/", after: ". If you send us 2 photos of your rack, we can tell you what we'd do first." },
      ] },
    ],
    relatedLinks: [
      { title: "Network rack installation and management", href: "/elv-services/network-racks/" },
      { title: "Structured cabling in Dubai", href: "/elv-services/structured-cabling/" },
    ],
  },
  {
    slug: "benefits-of-3cx-ip-pbx-for-dubai-businesses",
    hideOnHomepage: true,
    category: "Business telephony",
    seoTitle: "3CX for Dubai Businesses: Benefits and Cost Factors",
    seoDescription: "See how a 3CX phone system works for office and remote teams, what affects the cost, and which UAE calling rules to check with your provider before you commit.",
    title: "Benefits of 3CX IP PBX for Businesses in Dubai",
    description: "A 3CX IP PBX gives a business a software-based way to manage extensions and route calls across compatible phones and apps; the carrier and network shape its connection to public telephony.",
    readTime: "6 min read",
    image: "/images/service-telephony.webp",
    imageAlt: "Business IP telephone equipment used in a planned office communications system",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-29",
    ctaTitle: "What would 3CX cost for your office?",
    ctaDescription: "Send us the three numbers from the last section and your call plan to start a quotation.",
    ctaHref: "/contact/?service=3CX%20IP%20PBX%20Solutions",
    ctaLabel: "Discuss 3CX telephony",
    sections: [
      { heading: "What you gain, and when it's worth it", paragraphs: [
        "3CX is phone software for a whole company. It decides where each call goes: to a person, a team, a menu or voicemail. In daily work, that changes three things:",
        { list: ["One number can ring on several phones, so a call doesn't wait for one person.", "Callers choose sales or support themselves from a menu.", "A new colleague gets an extension without a new phone line, and the number stays with the company when someone leaves."] },
        "In our view it pays off when several people answer the same number or when calls have to reach different teams. It's more than you need if two or three people each answer their own mobile and your customers are happy with that.",
      ] },
      { heading: "What 3CX doesn't include", paragraphs: [
        "The software comes without a phone number and without an outside line. A working phone system has six parts, and they rarely come from one supplier:",
        { table: { name: "The six parts of a 3CX phone system", columns: ["What it does", "Who supplies it"], rows: [
          { label: "Software license", values: ["Menus, call routing, voicemail, computer and mobile apps", "3CX, usually through your installer"] },
          { label: "A place to run", values: ["A small server in your office, or hosting", "Your installer or a hosting company"] },
          { label: "Line and number", values: ["Connects you to the outside world", "Etisalat (called e& until October 2026) or du"] },
          { label: "Desk phones", values: ["Optional. A headset at the computer also works", "Your installer"] },
          { label: "Network", values: ["Cabling, a switch that can power the phones, steady internet", "Your IT company"] },
          { label: "Support", values: ["Changes, backups and help when calls fail", "Your installer"] },
        ] } },
        "A price only means something when you know which of the six parts it covers.",
      ] },
      { heading: "How a call moves through the office", paragraphs: [
        "This is a call plan for an example office with 12 people and one main number:",
        { ordered: true, list: ["A customer calls the main number and chooses sales or support.", "Sales rings on three phones at the same time for 20 seconds.", "If nobody answers, the sales manager's phone rings.", "If that fails too, the customer leaves a message and the team gets it by email.", "After working hours, callers hear the opening times and can leave a message."] },
        "Each step can be changed later without new hardware. Write your own version before you ask for prices, because the number of phones, the 3CX edition and the setup work all follow from it.",
      ] },
      { heading: "What it costs in the UAE", paragraphs: [
        "There's no single price, but public prices are enough for a first budget. Here is year one for the same office, with six desk phones, up to four outside calls at the same time and a line from du:",
        { table: { name: "Example budget for the first year", columns: ["First year", "Where the figure comes from"], rows: [
          { label: "Desk phones and setup", values: [aed(ipPhoneOffer.price), `Our published price for ${ipPhoneOffer.phones} IP phones, phones included. It covers the 3CX configuration, call routing and testing. With more users, the price can change`] },
          { label: "Line with 10 channels", values: [aed(duLineYear), "du Business SIP 10: AED 580 a month and AED 1,000 activation"] },
          { label: "Support", values: [aed(threeCxCareYear), `Our Standard 3CX Care plan, from AED ${threeCxCare.price} a month. It covers changes to extensions, menus and opening hours, and backup checks. Changes to ring groups need the Premium plan`] },
          { label: "3CX license", values: [`About ${aed(threeCxLicenseYear)}`, "3CX's price list: USD 300 a year for the Basic edition with 8 calls at the same time. The Pro edition costs USD 395"] },
          { label: "Small server or hosting", values: ["Ask for a price", "3CX hosts the Pro edition itself for USD 295 a year, but not the Basic edition"] },
          { label: "Network work", values: ["Only if needed", "Cabling, or a switch that can power the phones"] },
        ] } },
        `Together that's about ${aed(threeCxFirstYear)} before VAT, plus the server and any network work. We checked the prices from du and 3CX on 28 December 2026. du's line comes with a 12-month contract, and Etisalat has its own prices.`,
        "The line is the biggest item here, so compare lines first. Ten channels allow ten outside calls at once, and this office needs four. That's the smallest SIP plan on du's website, so ask Etisalat for a smaller one. If 3CX runs in your office, your present lines may be able to stay and connect through a gateway.",
        "The 3CX license is also priced by calls at the same time, and calls between colleagues count too. Each size has a maximum number of extensions as well. With ten people or fewer, look at 3CX's free version first. It's limited to 10 users and 4 calls at the same time. If 3CX hosts it for you, read the next section first. Not every edition has every feature, such as CRM links, so have your installer check each step of your call plan against the edition before you order.",
      ] },
      { heading: "Rules for calls over the internet", paragraphs: [
        "In the UAE, calls over the internet are a regulated service. Settle these points in writing before you order:",
        { list: ["The outside line has to come from a licensed provider such as Etisalat or du.", "That line is for normal phone calls. du states that internet calls over its SIP trunk are not permitted.", "Staff who answer from home, and calls between branches, need more care. The regulator, TDRA, says that a company using internet calling for its own internal calls needs a connection from a licensed provider that includes this feature. TDRA also lists the calling apps that are allowed, and 3CX was not on that list on 28 December 2026.", "The same question comes up when 3CX is hosted outside your office, because your calls then travel over the internet too."] },
        "Ask Etisalat or du which of your connections this covers, and get the answer by email. No installer can give you this permission, and that includes us.",
      ] },
      { heading: "Test your network before you buy", paragraphs: [
        "A phone call needs little speed. Cisco counts about 87 kbps in each direction for a standard call, so ten calls need roughly 1 Mbps up and 1 Mbps down. What ruins calls is a connection that isn't steady.",
        "You can check that yourself. Start a Teams or Zoom call on a computer connected by cable, then ask a colleague to upload a large file. If the voice breaks up, other traffic is pushing calls aside on that connection. Fix that before phone calls share it, and ask Etisalat or du whether the new phone line would use the same connection or its own.",
        "Then look at three things: a cable at every desk that gets a phone, a switch that can power phones over that cable (PoE), and battery power for the switch, the router and the phone system. Without the battery, a power cut also ends your calls.",
      ] },
      { heading: "What to send to suppliers", paragraphs: [
        "Three numbers are enough for a useful first answer: how many people need an extension, the most outside calls you have at the same time, and how many people have to answer away from the office.",
        { before: "Ready to compare companies? Our guide to ", linkText: "choosing a 3CX installer in Dubai", href: "/insights/choosing-a-3cx-implementation-partner-in-dubai/", after: " has a one-page brief you can copy, and the answers you should expect." },
      ] },
    ],
    references: [
      { title: "TDRA: questions about internet calling (VoIP)", url: "https://tdra.gov.ae/en/FAQs" },
      { title: "TDRA: list of allowed internet calling apps", url: "https://tdra.gov.ae/en/About/tdra-sectors/information-and-digital-government/departments/policy-and-programs-department/internet-guidelines" },
      { title: "du: Business SIP Trunk prices and questions", url: "https://www.du.ae/siptrunk" },
      { title: "Cisco: bandwidth of a voice call", url: "https://www.cisco.com/c/en/us/support/docs/voice/voice-quality/7934-bwidth-consume.html" },
      { title: "3CX: price list", url: "https://www.3cx.com/ordering/pricing/" },
      { title: "3CX: how the license is counted", url: "https://www.3cx.com/phone-system/licensing/" },
      { title: "3CX: free version and other price questions", url: "https://www.3cx.com/ordering/pricing/faq/" },
      { title: "3CX: connecting existing lines through a gateway", url: "https://www.3cx.com/docs/manual/configuring-voip-gateway/" },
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
    seoTitle: "How to Choose a 3CX Implementation Partner in Dubai",
    seoDescription: "What to ask a 3CX provider in the UAE before you sign: network checks, call flows, testing, cutover, handover and support. Use it to compare proposals.",
    title: "Choosing a 3CX Implementation Partner in Dubai",
    description: "A suitable 3CX implementation provider starts with business call flows and network readiness, then plans carrier dependencies, configuration, testing, training and ongoing support.",
    readTime: "5 min read",
    image: "/images/telephony-options/telephony-03.webp",
    imageAlt: "Office IP telephony hardware prepared for business system configuration",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-29",
    ctaTitle: "Send us your brief",
    ctaDescription: "Send us the same one-page brief you send to the others, and compare the answers.",
    ctaHref: "/contact/?service=3CX%20IP%20PBX%20Solutions",
    ctaLabel: "Discuss 3CX planning",
    sections: [
      { heading: "Send everyone the same brief", paragraphs: [
        "Quotes for a phone system are hard to compare, because every provider fills the gaps with their own assumptions. A one-page brief removes the gaps. This one is for an example office with 12 people. Replace the right side with your own answers.",
        { table: { name: "One-page brief for a 3CX quote", columns: ["Example"], rows: [
          { label: "People with an extension", values: ["12"] },
          { label: "Desk phones", values: ["6. The others use a headset at the computer"] },
          { label: "Most outside calls at once", values: ["4"] },
          { label: "Most calls between colleagues at once", values: ["2"] },
          { label: "Main number", values: ["04 number at Etisalat, in the company's name, not part of an internet bundle"] },
          { label: "Who answers", values: ["Three sales phones for 20 seconds, then the sales manager"] },
          { label: "After hours", values: ["Opening times, then voicemail to the sales email"] },
          { label: "Queues and recording", values: ["One queue for support, no recording"] },
          { label: "Answering outside the office", values: ["Two sales staff"] },
          { label: "Network", values: ["Cable at every desk, one 24-port switch with PoE"] },
        ] } },
        "Take the time to get the two call numbers right. The phone line needs room for all outside calls, also those with suppliers. The 3CX license is sold by calls at the same time and counts both kinds. Each license size also has a maximum number of extensions.",
      ] },
      { heading: "What good answers sound like", paragraphs: [
        { table: { name: "Questions for a 3CX provider", columns: ["A good answer", "Be careful if"], rows: [
          { label: "Will you check our network before you quote?", values: ["They ask about your switch, cabling, firewall and internet", "You get a price per phone and no questions"] },
          { label: "Which edition do we need?", values: ["They name the feature from your brief that decides it", "They suggest the highest edition without a reason"] },
          { label: "In whose name are the license and the line?", values: ["In yours, and you get the logins", "They keep both"] },
          { label: "Which internet calls are allowed in the UAE?", values: ["They ask you to get a written answer from Etisalat or du", "They promise free calls to other countries"] },
          { label: "What if the new system fails on the first morning?", values: ["They have a plan for that same morning, for example calls sent to a mobile, and know who switches it on", "They say it won't happen"] },
        ] } },
        { before: "The fourth question is specific to the UAE. Our article on ", linkText: "3CX costs and UAE calling rules", href: "/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/", after: " explains what to ask your telecom provider." },
      ] },
      { heading: "Can you keep your number?", paragraphs: [
        "If you move a landline number between Etisalat (called e& until October 2026) and du, the rules come from TDRA, the UAE's telecom regulator:",
        { list: ["The new provider has to be able to serve your address. Ask this first.", "The new provider handles the transfer, and the transfer itself is free. Your old contract and open bills still have to be settled, or the number can be cut off.", "For a company it can take up to 10 working days, and it only happens during working hours.", "The request can be refused if your details differ from what the old provider has on file. Check this first if your company has changed its name or address.", "If phone and internet are one bundle, moving the number cancels the internet part.", "You can take the number back to the old provider within 7 working days."] },
        "Changing the type of line at the same provider is a separate question. du, for example, says that only its ISDN 30 numbers can move to its SIP trunk. Ask about your exact number before you sign for a new system.",
      ] },
      { heading: "Eight tests before you switch", paragraphs: [
        "A new business line comes with its own numbers (du's smallest SIP plan includes 100), so you can test the system while customers still use the old one. Try these with your installer in the room:",
        { ordered: true, list: ["A mobile calls in. The menu plays and the right team rings.", "A desk phone calls a landline and a mobile. Both sides hear each other clearly.", "Nobody answers. The call moves on after the time you chose.", "Someone calls after hours. They hear the opening times and can leave a message.", "A caller is passed to a colleague without being cut off.", "Your busiest moment is copied: everyone calls at once, plus one more. You hear what that last caller hears.", "The internet cable is unplugged. You know what still works.", "The power is switched off. The phones stay on for as long as the battery should last."] },
        "Write down each result. The sheet shows what was agreed and tested, which helps when something changes later.",
      ] },
      { heading: "Plan the day of the switch", paragraphs: [
        "How you can go back depends on your line. If the line stays and only the phone system changes, keep the old system next to the new one until everything works. If the number moves to another provider or another type of line, plugging the old system in again doesn't help: the old line no longer gets your calls.",
        "In that case, ask the new provider beforehand if it can forward the main number to a mobile. Forwarding that's set inside 3CX stops when 3CX stops. A transfer to another provider only happens during working hours. Ask the new provider for the day, and book your installer for it. Tell your staff the day before, and repeat the first six tests on the main number as soon as it has moved.",
      ] },
      { heading: "What you should own afterward", paragraphs: [
        { list: ["The license and the phone line, in your company's name", "The admin login, and a list of everyone else who has one", "The call plan and extension list as they are now, not as they were quoted", "A recent backup, and the name of the person who makes the next one", "The sheet with your test results", "One support contact, with hours and price"] },
        "With these six things, another company can continue the work if you ever want to change.",
      ] },
      { heading: "How we can help", paragraphs: [
        "We install 3CX and IP phones in Dubai and across the UAE, together with the cabling and network they need, and our engineers show your team how to use the phones. We don't claim a 3CX partner certification, so ask us the same questions you'd ask anyone.",
        { before: "For a system that's already running, you can compare our three ", linkText: "3CX support plans", href: "/elv-services/3cx/", after: `, from AED ${carePlanGroups.E.plans[0].price} a month. VAT applies where applicable.` },
      ] },
    ],
    references: [
      { title: "TDRA: moving a fixed line number between providers", url: "https://tdra.gov.ae/en/consumer-tool-hub/topics/porting-numbers" },
      { title: "du: Business SIP Trunk, questions about existing numbers", url: "https://www.du.ae/siptrunk" },
      { title: "3CX: licensing", url: "https://www.3cx.com/phone-system/licensing/" },
      { title: "3CX: firewall and router configuration", url: "https://www.3cx.com/docs/manual/firewall-router-configuration/" },
    ],
    relatedLinks: [
      { title: "3CX IP PBX solutions", href: "/elv-services/3cx/" },
      { title: "Business IP telephony", href: "/elv-services/ip-telephony/" },
      { title: "Enterprise networking", href: "/it-services/networking/" },
      { title: "Benefits of 3CX IP PBX for Dubai businesses", href: "/insights/benefits-of-3cx-ip-pbx-for-dubai-businesses/" },
    ],
  },
  {
    slug: "finovision-accounting-firm-website",
    category: "Project story",
    linkLabel: "Read the story",
    seoTitle: "Website for a UAE Accounting Firm: Finovision",
    seoDescription: "See how Duotek built the Finovision website: seven pages, eight clearly explained services, short enquiry forms and answers to common questions.",
    title: "Building a clear website for a UAE accounting firm",
    description: "How Duotek designed and built a seven-page website for Finovision, an accounting, audit and tax support firm in Sharjah.",
    readTime: "4 min read",
    image: "/images/project-finovision-website.webp",
    imageAlt: "Home, services and contact pages of the Finovision website",
    publishedAt: "2026-12-25",
    modifiedAt: "2026-12-28",
    ctaTitle: "Need a website for your business?",
    ctaDescription: "Tell us what you offer and who your customers are, and we will send you a quotation.",
    ctaHref: "/contact/?service=Custom%20software%20engineering",
    ctaLabel: "Discuss your project",
    ctaSecondaryHref: "https://software.duotek.ae/",
    ctaSecondaryLabel: "Visit software.duotek.ae",
    sections: [
      { heading: "The task: eight services, one visitor", paragraphs: [
        "Finovision Business Solutions LLC is an accounting, audit and tax support firm in Sharjah Media City. It offers eight services, from bookkeeping and audit to ERP, e-invoicing, point-of-sale systems and IT support.",
        { before: "Someone who needs one of these shouldn't have to read about the other seven. You can see the result at ", linkText: "finovision.net", href: "https://www.finovision.net/", after: "." },
      ] },
      { heading: "Three designs you could open in a browser", paragraphs: [
        "On 24 October 2026 we had three finished homepages to click through. Four days later one of them was chosen, the other two were deleted, and the single page grew into a website of seven pages.",
        "A page you can open and click tells you more than a description can, so we'd start the next project the same way.",
      ] },
      { heading: "Where the text came from", paragraphs: [
        "The pages weren't written from nothing. We worked from four documents: a company profile in Word, another one from 2020, a PDF about the firm's VAT services and the text of its previous website. They were enough to fill the five main pages on 28 October, the day the design was chosen. The privacy policy and the terms followed the same day.",
        "Old documents bring old facts with them. The profile and the old website text both gave Sunday to Thursday as working days, and so did our first version. It was corrected to Monday to Friday on 2 November. The larger changes ended that day too, nine days after the three designs.",
      ] },
      { heading: "What we took out again", paragraphs: [
        "These four changes are from the project's own history:",
        { table: { name: "What was removed from the Finovision website", columns: ["Before", "After"], rows: [
          { label: "Homepage text", values: ["The same points came up in several sections", "Each section says one thing"] },
          { label: "Contact form", values: ["A send button and a WhatsApp button next to each other", "One send button. WhatsApp is in the footer of every page"] },
          { label: "Legal pages", values: ["A side menu and a print button", "One plain column of text"] },
          { label: "Loading screen", values: ["A full green screen with the logo and a progress bar", "A small logo when the site first opens"] },
        ] } },
      ] },
      { heading: "What stayed", paragraphs: [
        { list: ["One services page with a short explanation and a contact button for each of the eight services", "A separate page for VAT and corporate tax, split into nine short topics", "A contact form that needs only a name and an email address. Phone and message are optional", "An interactive panel on the homepage with a simplified corporate tax example. Visitors choose a company type and move a revenue slider. The note below it says \"Illustrative estimate only\""] },
        "The site is written in HTML, CSS and JavaScript without a page builder. It has no plugins to update, but changes to the text are made in the code. For a site that changes every week, we'd suggest an editor instead.",
      ] },
      { heading: "What we only saw on a small screen", paragraphs: [
        "After the launch we tested the site again at phone and tablet sizes and found two faults that don't show on a wide screen. On phones and tablets, the menu opened in a small box that showed only \"Home\". On phones up to about 390 pixels wide, part of the homepage text and its main button were cut off. Both were fixed on 25 December 2026.",
        "We had already done a round of work for small screens on 28 October. The menu fault came in later, with a new design for the header.",
      ] },
      { heading: "What you can use for your own website", paragraphs: [
        { list: ["Ask to open the designs in a browser before you choose.", "Collect what you already have: company profile, service leaflets, old website. Check the working days, phone number and email address in them first.", "Give each service its own explanation and its own button, so people can start with what they need.", "Remove every form field you can live without.", "Read your homepage aloud. Where you hear the same point twice, delete one of them.", "Open the site on the smallest phone in the office and tap the menu. Do it again after every design change."] },
        "The website is still new, so we can't tell you yet how many enquiries it brings.",
      ] },
    ],
    relatedLinks: [
      { title: "Custom software development", href: "/software/" },
      { title: "Business email solutions", href: "/it-services/business-email/" },
    ],
  },
  {
    slug: "connect-mobile-app-to-erp-crm-dubai",
    category: "Software integration",
    seoTitle: "Connect a Mobile App to Your ERP and CRM in Dubai",
    seoDescription: "Planning a mobile app that works with your ERP or CRM? See the connection options, what affects the cost and the questions to ask a developer in Dubai.",
    title: "How to connect a mobile app to your ERP and CRM",
    description: "The three ways to connect, what to check in your current system, what affects the cost, and what to ask a developer before you order.",
    readTime: "6 min read",
    image: "/images/service-software.webp",
    imageAlt: "A team planning business software around laptops, a monitor and a phone",
    publishedAt: "2026-12-26",
    modifiedAt: "2026-12-28",
    ctaTitle: "Want to connect an app to your ERP or CRM?",
    ctaDescription: "Tell us which system you use and the one task you want to make easier.",
    ctaHref: "/software/#enquiry",
    ctaLabel: "Discuss your integration",
    ctaSecondaryHref: "https://software.duotek.ae/#work",
    ctaSecondaryLabel: "See our apps and websites",
    sections: [
      { heading: "The short answer", paragraphs: [
        "Yes, you can usually do it, as long as your ERP or CRM has a safe way to share its data. So don't start with the screens. Find out what your system allows, which data your app needs, and which system has the correct version.",
      ] },
      { heading: "What the connection does", paragraphs: [
        "Without it, your team types everything twice: once in the app and again in the office. With it, you type it once. For example:",
        { list: ["Your salesperson checks stock and places an order in front of the customer.", "Your technician closes a job on site, and you see it in the office.", "Your customer asks for a service in the app, and it's in your CRM.", "You approve a purchase from your phone."] },
        "Pick 1 or 2 of these. Don't try to copy the whole ERP, because you'll still be testing it next year.",
      ] },
      { heading: "3 ways to connect", paragraphs: [
        "An API is a door that lets 1 system ask another for information. Most connections use one.",
        { table: { name: "Three ways to connect a mobile app to an ERP or CRM", columns: ["Use it when", "Watch for"], rows: [
          { label: "Direct API", values: ["You've got 1 modern system with a documented API", "If that system stops, your app does too"] },
          { label: "A service in between", values: ["You've got 2 or more systems, or rules that apply to all of them", "It's more to build, and you'll need hosting"] },
          { label: "Scheduled transfer", values: ["Your system's old and has no API", "It isn't live, so your app can show old data"] },
        ] } },
        "Don't connect your app straight to the ERP database. It's harder to secure, and 1 ERP update can break it.",
      ] },
      { heading: "Check your current system first", paragraphs: [
        "Before you speak to a developer, collect these 5 things. It'll save you a meeting:",
        { ordered: true, list: ["The name and version of your ERP and CRM, and where they run: in the cloud or on your own server.", "Is there an API, and does your license include it?", "Who supports it today, and will they help you?", "Have you got a test copy? You don't want to try things on real records.", "Any fields or approval steps you've added."] },
        { before: "If it's running on a server in your office, your network, firewall and backups are part of the job too. That's where our ", linkText: "server installation and configuration", href: "/it-services/server-installation/", after: " work comes in." },
      ] },
      { heading: "Decide which system is in charge", paragraphs: [
        "Say you change a customer's phone number in the app, and your accountant changes it in the ERP. Which one's right? Decide that now. Your CRM could own the customer details, and your ERP could own prices and stock. Then agree what happens when:",
        { list: ["the phone has no signal", "2 people change the same record", "the ERP's offline", "a transfer stops halfway"] },
        "Your app should tell you what went wrong, keep your work if it can, and save the error so someone can fix it.",
      ] },
      { heading: "Security questions to settle", paragraphs: [
        { list: ["What can each person see and change?", "What do you do when someone leaves, or loses their phone?", "What's stored on the phone, and is it encrypted?", "Where's your data hosted?", "Can you see who changed what?"] },
      ] },
      { heading: "Plan for UAE e-invoicing too", paragraphs: [
        "The UAE is making e-invoicing mandatory in stages. If you're under these rules and your revenue is AED 50 million or more, the Federal Tax Authority says you must use it by 1 January 2027. If you're below AED 50 million, you've got to appoint an Accredited Service Provider by 31 March 2027 and start by 1 July 2027. Your accountant can tell you if the rules apply to you.",
        "So if your ERP sends invoices, ask your supplier how they'll reach that provider before you build an app on top. You don't want to change your ERP twice.",
      ] },
      { heading: "What affects the cost", paragraphs: [
        "You'd think it's the number of screens. It's usually these:",
        { list: ["How many systems you're connecting", "How good their APIs are", "Does the data go 1 way or both ways?", "Does it have to work offline?", "How many user roles and approval steps you've got", "iPhone, Android or both", "Testing, store release and support after launch"] },
        "If someone gives you a price before they've looked at your ERP, it's a guess. Ask for a short technical review first.",
      ] },
      { heading: "7 questions to ask a developer", paragraphs: [
        { ordered: true, list: ["Have you checked that our ERP version supports this?", "What will you need from our ERP supplier?", "Who owns the source code, the store accounts and the documents?", "How will you test it without touching our live data?", "How will we know when a transfer fails?", "Who updates the app when our ERP, iOS or Android changes?", "What do we get after launch, and what costs extra?"] },
        "Get the answers in writing, inside your proposal.",
      ] },
      { heading: "A sensible order of work", paragraphs: [
        { ordered: true, list: ["Look at your systems and pick the task you want to fix.", "Agree the scope: who owns the data, who can do what, and what happens when it fails.", "Try the connection with a small test before you design every screen.", "Build the first version and give it to 3 or 4 real users.", "Launch it, support it, then add your next task."] },
        { before: "We build ", linkText: "custom software, mobile apps and websites", href: "https://software.duotek.ae/", after: " for businesses in Dubai and across the UAE. We look after networks and servers too, which helps if your ERP's in your own office." },
      ] },
    ],
    faqs: [
      { question: "Can we connect an app to an older ERP?", answer: "Often, yes. It depends on the version and the access you've got. If there isn't an API, you may need a scheduled transfer or a service in between." },
      { question: "Do we have to replace our ERP?", answer: "Not always. If it still suits you and it lets you reach the data safely, your app can work next to it." },
      { question: "Will the app work without internet?", answer: "Yes, if we plan it that way. Tell your developer early which tasks you need offline, because it changes how the data's saved." },
    ],
    references: [
      { title: "Emirates News Agency: FTA sets 2027 e-Invoicing deadlines (29 September 2026)", url: "https://www.wam.ae/en/article/c2holpz-fta-sets-2027-e-invoicing-deadlines-based-business" },
      { title: "UAE Ministry of Finance: changes to the eInvoicing decisions (10 May 2026)", url: "https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/" },
    ],
    relatedLinks: [
      { title: "Custom software development", href: "/software/" },
      { title: "Server installation and configuration", href: "/it-services/server-installation/" },
      { title: "Project story: the Finovision website", href: "/insights/finovision-accounting-firm-website/" },
    ],
  },
  {
    slug: "office-move-it-checklist-dubai",
    category: "Office fit-out",
    seoTitle: "Office Move IT Checklist for Dubai Businesses",
    seoDescription: "Moving to a new office in Dubai? See what to plan for cabling, internet, Wi-Fi, phones, CCTV and door access, and when to do it, before the ceiling closes.",
    title: "Moving to a new office in Dubai: the IT checklist",
    description: "What to plan for cabling, internet, Wi-Fi, phones, cameras and door access, and the right time to do each one.",
    readTime: "6 min read",
    image: "/images/industry-office.webp",
    imageAlt: "New office with a network rack behind glass, a meeting room and a door access reader",
    publishedAt: "2026-12-28",
    modifiedAt: "2026-12-28",
    ctaTitle: "Planning an office move or fit-out?",
    ctaDescription: "Send us your floor plan, the number of people and your moving date.",
    ctaHref: "/contact/",
    ctaLabel: "Discuss your new office",
    sections: [
      { heading: "The first wall or ceiling to close sets your date", paragraphs: [
        "Cables for computers, phones, Wi-Fi, cameras and doors run above the ceiling, inside walls and under floors. Once one of these is closed, a forgotten cable means opening it again. So the IT plan has to be ready before that day.",
        "This checklist follows one example from beginning to end: 20 people on 300 m², with two meeting rooms. Put your own numbers next to ours.",
      ] },
      { heading: "What to do, in the right order", paragraphs: [
        { table: { name: "Office move IT tasks in order", columns: ["What has to happen", "Who does it"], rows: [
          { label: "Before you sign the lease", values: ["Ask Etisalat (called e& until October 2026) and du if the building is connected, and how long a new line takes. Ask the landlord which cables and outlets are already inside, and which permits the work needs", "You"] },
          { label: "Lease signed", values: ["Order the internet line and get the installation date in writing", "You"] },
          { label: "Floor plan", values: ["Mark every network point, the rack, the cameras and the doors. Choose doors and locks together, before the doors are ordered", "Fit-out and IT company"] },
          { label: "Walls and ceiling open", values: ["Pull the cables, label both ends and photograph the routes. Include a cable from the point where each provider's line comes in, often a cabinet near the entrance, to the rack. Use a spare point for each. Before anything closes, count the cables and check each one for a break", "Cabling team"] },
          { label: "Ceiling closed", values: ["Fit the outlets and the rack. Then test every cable from end to end", "Cabling team"] },
          { label: "Before the furniture", values: ["Install access points, cameras and door readers", "Each installer"] },
          { label: "At least 10 working days before the move", values: ["If you change your phone provider, ask the new one to transfer your landline number", "You"] },
          { label: "Last week", values: ["Backup, labels and photos in the old office, as listed below", "You and the IT company"] },
          { label: "Before the moving weekend", values: ["The new internet line works in the rack", "Telecom provider and IT company"] },
          { label: "Moving weekend", values: ["Move, connect everything and go through the test list below", "Movers and IT company"] },
          { label: "First week", values: ["Check the Wi-Fi with everyone in the office, and collect the documents. Change your address on Google, your website and LinkedIn", "IT company and you"] },
        ] } },
        "The ten working days come from TDRA, the UAE's telecom regulator. It's the longest time TDRA gives for moving a company's landline number to another provider, so ask earlier if you can. Agree on a day that isn't before the move. If phone and internet are one bundle, moving the number also ends the internet in the old office.",
        "If you stay with your provider, ask how long it takes to move the line to the new address.",
      ] },
      { heading: "Count the network points", paragraphs: [
        "Desks are only part of the count. Our example needs at least 44 points. With two outlets at every desk and two cables to every access point, it's 67.",
        { table: { name: "Network points for a 20-person office", columns: ["At least", "Recommended"], rows: [
          { label: "Desks for 20 people", values: ["20", "40"] },
          { label: "Printers", values: ["3", "3"] },
          { label: "Two meeting rooms", values: ["4", "4"] },
          { label: "Three Wi-Fi access points", values: ["3", "6"] },
          { label: "Cameras", values: ["4", "4"] },
          { label: "Doors with a reader", values: ["2", "2"] },
          { label: "Spare", values: ["8", "8"] },
          { label: "Total", values: ["44", "67"] },
          { label: "Patch panels with 24 ports", values: ["2", "3"] },
        ] } },
        "The second column follows two sources. TDRA's building manual asks for double outlets, each socket with its own cable. It's written for the network of the building, but it's a good measure for an office too. The TIA cabling standard has asked for two cables to every access point since 2023.",
        "With one outlet per desk, the computer is plugged into the phone and both share one cable. If that phone fails, the computer is offline too. A second outlet avoids this, and it costs least while the walls are open.",
        "Put at least two of the spare points above the ceiling, for an access point or a camera you may need later. If the office was used before, have the old cables tested first. You may only have to add what's missing.",
        { before: "The full test needs both ends connected, so the results come when the rack is in place. In our ", linkText: "structured cabling projects", href: "/elv-services/structured-cabling/", after: ", every link is tested with a Fluke tester and you get the results." },
      ] },
      { heading: "Rack, internet and Wi-Fi", paragraphs: [
        { before: "The rack needs power, cooling and free space in front and behind, so a store room is the wrong place. Our guide to ", linkText: "planning a network rack", href: "/insights/planning-a-maintainable-network-rack/", after: " covers layout, access and power." },
        "If your work stops without internet, ask for a second line from the other operator. Not every building has both, which is one more reason to ask before you sign.",
        "For open offices, Cisco Meraki suggests one Wi-Fi access point for every 110 to 185 m². Our 300 m² would need two or three. We planned three, because the walls of the two meeting rooms weaken the signal. When people have moved in, walk through the office with a phone and check the signal again.",
      ] },
      { heading: "Phones, cameras and doors", paragraphs: [
        { before: "Reception and sales need a desk phone more than people who mostly write emails. With us, ", linkText: "six IP phones", href: "/elv-services/ip-telephony/", after: ` cost ${aed(ipPhoneOffer.price)} installed, phones included. Ask us about cabling, phone lines and licenses before you order. VAT applies where applicable.` },
        { before: "Write down what each camera has to show, for example faces at the entrance or the door of the server room. That decides the ", linkText: "type of camera", href: "/elv-services/cctv/", after: ". Ask building management and the camera installer which approvals you need and how long recordings have to be kept." },
        { before: "Not every door needs a reader. Our example has two, at the main entrance and the server room. A frameless glass door often needs a different lock from a wooden one, for example a magnetic lock with brackets made for glass. So choose the ", linkText: "access control system", href: "/elv-services/access-control/", after: " before the doors are ordered. Agree with building management how each door opens in a fire alarm or a power cut." },
      ] },
      { heading: "Before you unplug the old office", paragraphs: [
        { ordered: true, list: ["Make a full backup, and restore one file from it to see that it works.", "Photograph the rack and the cables behind it.", "Put the user's name on every computer, screen and docking station.", "Write down the settings for internet, printers and shared folders.", "Delete company data from everything you leave behind."] },
        "A server needs its own plan: who moves it, how long it's off, and who checks it afterward. Friday evening is a good time to start if your office is closed at the weekend. Book the people for that weekend in advance.",
      ] },
      { heading: "Test before the first working day", paragraphs: [
        { list: ["Internet by cable and by Wi-Fi, in every room", "Printing and scanning", "Email and shared files", "A call from outside and a call to a mobile", "Every camera, live and recorded", "Every door, with a real staff card", "A video call from each meeting room"] },
      ] },
      { heading: "Documents to collect", paragraphs: [
        { list: ["Test results for every cable", "A floor plan with the number of each point", "Logins for the equipment, given to a person you name", "Warranty papers for the devices", "One support contact, with working hours"] },
        { before: "Give one person the whole list, whether that's your office manager, the fit-out company or us. We do the cabling, the network and the phones for offices in Dubai and across the UAE, and an ", linkText: "IT support plan", href: "/it-services/it-amc/", after: " covers the time after the move." },
      ] },
    ],
    references: [
      { title: "TDRA: moving a fixed line number between providers", url: "https://tdra.gov.ae/en/consumer-tool-hub/topics/porting-numbers" },
      { title: "TDRA: building manual for telecom networks, pages 45 and 59", url: "https://tdra.gov.ae/-/media/TDRA-Media/Resources/Resources-2024/Building-Manual-English-V11.ashx" },
      { title: "TIA: two cables for every access point (March 2023)", url: "https://tiaonline.org/standardannouncement/tia-issues-new-commercial-building-telecommunications-infrastructure-standard-addendum-1-balanced-single-twisted-pair-cabling-cabling-requirements-for-wireless-access-points-standard/" },
      { title: "Cisco Meraki: planning access points", url: "https://documentation.meraki.com/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices-_RF_Design" },
    ],
    relatedLinks: [
      { title: "Structured cabling in Dubai", href: "/elv-services/structured-cabling/" },
      { title: "Access control systems", href: "/elv-services/access-control/" },
      { title: "Cat6 or Cat6A for your office", href: "/insights/cat6-vs-cat6a-structured-cabling/" },
    ],
  },
];
