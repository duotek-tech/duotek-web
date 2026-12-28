import { carePlanGroups, carePlanPriceSummary } from "./care-plans";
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
    readTime: "5 min read",
    image: "/images/service-telephony.webp",
    imageAlt: "Business IP telephone equipment used in a planned office communications system",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-28",
    ctaTitle: "Planning a 3CX or IP telephony project?",
    ctaDescription: "Discuss your users, call flows, network readiness and site requirements with the Duotek Group team.",
    ctaHref: "/contact/?service=3CX%20IP%20PBX%20Solutions",
    ctaLabel: "Discuss 3CX telephony",
    sections: [
      { heading: "What is 3CX, in plain words?", paragraphs: [
        "It's software that runs your office phones. The old way was a box on the wall with a wire to each desk. With 3CX, your phones are on the same network as your computers, and you manage them from a web page.",
        "You'll hear 3 terms, so here they are. The PBX is the part that routes your calls. An extension is each person's short number, like 101. A SIP trunk is the line from your telecom provider that connects you to the outside world.",
      ] },
      { heading: "What you get from it", paragraphs: [
        { list: ["Your main number rings the right team, not one tired person at reception.", "Your staff can answer on a desk phone, a computer or a mobile app.", "Callers hear a menu: press 1 for sales, press 2 for support.", "After 6 pm, calls go to voicemail or to whoever's on duty.", "When someone leaves, you keep the number and the customer."] },
        "That last one matters. If your sales team gives out personal mobile numbers, those customers can leave when they do.",
      ] },
      { heading: "How a call reaches you", paragraphs: [
        "Say you've got 12 people and 1 main number. A customer calls and presses 1. It rings 3 sales phones for 20 seconds. If nobody picks up, it rings your manager's app. Still nothing? They leave a voicemail and you get it by email. You decide each step, and you can change it later.",
      ] },
      { heading: "Office, home or both", paragraphs: [
        "Your extension isn't tied to your desk. Take your laptop home, open the 3CX Web Client or the app, and you're still on 101. Check 2 things first: that each person has a good connection, and that nobody has opened your phone system's admin page to the whole internet. We'd never do that.",
      ] },
      { heading: "Is your network ready?", paragraphs: [
        "Voice doesn't need much speed. A normal call uses about 0.1 Mbps each way, so 10 calls at once need around 1 Mbps. What it does need is a steady connection. If your Wi-Fi drops or your switch is 12 years old, you'll hear it.",
        { list: ["Can your switches power the phones over the cable (PoE)?", "Is there a cable at each desk?", "What happens to your phones in a power cut?", "Who looks after the firewall?"] },
        { before: "3CX publishes its own firewall rules, and they change with the setup. If you aren't sure, start with a check of your ", linkText: "office network", href: "/it-services/networking/", after: "." },
      ] },
      { heading: "What it costs", paragraphs: [
        "You won't find 1 price that fits everybody. You're paying for up to 6 things: the 3CX license, hosting or a server, the phones, the line from your provider, the setup, and support.",
        { before: "Here's what we can tell you. We install ", linkText: "6 IP phones for AED 2,500", href: "/elv-services/ip-telephony/", after: ", phones included. VAT applies where applicable. Licenses and lines are extra, so ask about those before you order." },
        { before: `Already running 3CX? Our support plans start from AED ${carePlanGroups.E.plans[0].price} a month. You'll see all 3 on our `, linkText: "3CX page", href: "/elv-services/3cx/", after: "." },
      ] },
      { heading: "The UAE rules on internet calls", paragraphs: [
        "In the UAE, the regulator is TDRA. Your outside line has to come from a licensed provider or an approved arrangement, so talk to e& or du about yours. Phones that call each other inside your own office network are a different matter.",
        "Rules change, so check with your provider and read the TDRA pages below before you sign. We set up the phone system, and your provider supplies the line and the number.",
      ] },
    ],
    faqs: [
      { question: "Can we use 3CX in the office and at home?", answer: "Yes. You can use a desk phone at work and the app or web client at home, on the same extension. You'll need a good connection and a safe setup." },
      { question: "Does 3CX come with a phone number?", answer: "No. It's only the software. Your number and your line come from a licensed provider, and you'll have a separate contract with them." },
      { question: "Will it work on our current network?", answer: "Often, but don't assume it. We'd check your switches, cabling, firewall and internet first, and tell you what needs to change." },
      { question: "What makes a 3CX system cost more?", answer: "More users, more calls at the same time, new phones, moving your numbers, and any network work you need first. Extra menus and queues take more setup time too." },
      { question: "What should we check before we use internet calling in the UAE?", answer: "Ask your provider if your line is licensed for the way you'll use it, and check TDRA's current rules. It depends on your setup, so don't rely on what another company does." },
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
    seoTitle: "How to Choose a 3CX Implementation Partner in Dubai",
    seoDescription: "What to ask a 3CX provider in the UAE before you sign: network checks, call flows, testing, cutover, handover and support. Use it to compare proposals.",
    title: "Choosing a 3CX Implementation Partner in Dubai",
    description: "A suitable 3CX implementation provider starts with business call flows and network readiness, then plans carrier dependencies, configuration, testing, training and ongoing support.",
    readTime: "5 min read",
    image: "/images/telephony-options/telephony-03.webp",
    imageAlt: "Office IP telephony hardware prepared for business system configuration",
    publishedAt: "2026-12-15",
    modifiedAt: "2026-12-28",
    ctaTitle: "Evaluating a 3CX implementation partner in Dubai?",
    ctaDescription: "Review call flows, LAN readiness, carrier dependencies and support responsibilities with Duotek Group.",
    ctaHref: "/contact/?service=3CX%20IP%20PBX%20Solutions",
    ctaLabel: "Discuss 3CX planning",
    sections: [
      { heading: "Write down how you want calls to work", paragraphs: [
        "Do this before you call anyone. It'll take you about 20 minutes, and you'll get better quotes because all 3 providers will be pricing the same thing.",
        { list: ["How many people need an extension: 5, 15 or 50?", "What's your main number, and whose name is it in?", "Who answers first, who's second, and how many seconds should it ring before it moves on?", "What happens after 6 pm, on Saturday and on Sunday?", "Who works from home?", "Do you need calls recorded?"] },
        "Then send the same list to 3 providers. If one of them sends you a price without asking a single question, you've learned something.",
      ] },
      { heading: "Ask what they'll check on your network", paragraphs: [
        "When calls sound bad, look at the network first: the switch, the Wi-Fi or the firewall. So ask them 1 question before you ask for a price: will you look at our network? A good answer covers 5 things, which are your switches, your cabling, your firewall, your internet and what happens in a power cut.",
        "3CX has an official firewall guide, and there's a link below. You don't have to read it, but your provider should know it.",
      ] },
      { heading: "Get the call plan on paper", paragraphs: [
        "You should see a simple drawing before anyone installs anything. It might say: main number, then a menu, then 3 sales phones for 20 seconds, then voicemail. If you can't follow it, it isn't finished.",
        "Ask who deals with e& or du as well. Your outside line has to come from a licensed UAE provider or an approved arrangement. Keeping your old 04 number? Find out who does the paperwork and how many days it takes, because you can't switch over until that's done.",
      ] },
      { heading: "Don't switch without a test", paragraphs: [
        "Being able to log in doesn't mean it works. Before you move your main number, sit down with them and try these 8 things:",
        { ordered: true, list: ["A call in from a mobile.", "A call out to a landline.", "Each option in the menu.", "A call that nobody answers.", "A call after hours.", "A transfer between 2 people.", "The mobile app, off your Wi-Fi.", "What you hear when the internet's unplugged."] },
        "Pick a quiet time, like Friday after 6 pm, and ask for the way back. If it isn't working at 9 am on Monday, how do you get your old system running again, and who comes to do it?",
      ] },
      { heading: "What you should have at the end", paragraphs: [
        { list: ["A list of your extensions and who has them", "The final call plan", "A backup, and the name of who makes the next one", "The admin login, sent to you safely and not in a group chat", "A number to call when it stops working"] },
        "Your staff need about 15 minutes too, just to learn how to answer, transfer a call and check their voicemail. Skip that, and you'll be the help desk.",
      ] },
      { heading: "Compare the quotes line by line", paragraphs: [
        "A cheap quote often leaves things out. Check that all of them include the same things:",
        { table: { name: "What to compare in 3CX quotes", columns: ["Ask", "Why it matters"], rows: [
          { label: "License", values: ["Which 3CX edition, for how many users, and who renews it?", "You'll pay for it again"] },
          { label: "Phones", values: ["How many, and which model?", "They're often a big part of the price"] },
          { label: "Network work", values: ["Is it included?", "New switches or cables can surprise you"] },
          { label: "Number transfer", values: ["Who does it?", "Your main number depends on it"] },
          { label: "Support", values: ["What do we get each month?", "You'll want changes in week 2"] },
        ] } },
      ] },
      { heading: "Where we fit in", paragraphs: [
        { before: "We set up 3CX and IP phones in Dubai and across the UAE, and we do the cabling and network under them. We don't claim a 3CX partner certification, so ask us the same questions you'd ask anyone. Our ", linkText: "3CX page", href: "/elv-services/3cx/", after: ` has 3 support plans, starting from AED ${carePlanGroups.E.plans[0].price} a month.` },
      ] },
    ],
    faqs: [
      { question: "What should a 3CX quote include?", answer: "The license, the phones, the setup, any network work, your number transfer, testing, staff training and support. If you don't see one of them, ask before you sign." },
      { question: "Should they check our network first?", answer: "Yes. If your switches, Wi-Fi or firewall aren't ready, your calls won't be clear, and you'll blame the wrong thing." },
      { question: "Who gives us our phone number in the UAE?", answer: "A licensed provider such as e& or du. Your 3CX installer connects to that line, but they can't create the number for you." },
      { question: "Is Duotek a certified 3CX partner?", answer: "We don't claim a 3CX partner certification. We do install 3CX, IP phones and the networks they run on." },
      { question: "What happens after we go live?", answer: "You should have your documents, a trained team and a number to call. Expect 2 or 3 small changes in the first month. That's normal." },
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
  {
    slug: "finovision-accounting-firm-website",
    category: "Project story",
    linkLabel: "Read the story",
    seoTitle: "Website for a UAE Accounting Firm: Finovision",
    seoDescription: "See how Duotek built the Finovision website: seven pages, eight clearly explained services, short enquiry forms and answers to common questions.",
    title: "Building a clear website for a UAE accounting firm",
    description: "How Duotek designed and built a seven-page website for Finovision, an accounting, audit and tax support firm in Sharjah.",
    readTime: "2 min read",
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
      { heading: "The client", paragraphs: [
        "Finovision Business Solutions LLC is an accounting, audit and tax support firm in Sharjah Media City. They work with businesses across the UAE, Oman and India.",
        { before: "We designed and built their website. You can try it yourself at ", linkText: "finovision.net", href: "https://www.finovision.net/", after: "." },
      ] },
      { heading: "We made 3 designs first", paragraphs: [
        "Before we built anything, we made 3 different homepages. 1 was chosen, and we built the rest of the website to match it.",
        "You'll find 7 pages: home, about, services, VAT and corporate tax, contact, and 2 legal pages. We wrote it in HTML, CSS and JavaScript. There's no page builder behind it.",
      ] },
      { heading: "8 services, and you can find yours", paragraphs: [
        "They do more than accounting. If you need bookkeeping, an audit, ERP, e-invoicing, a point-of-sale system or IT support, you'll see it on 1 page. Each of the 8 services has a short explanation and its own contact button.",
        "VAT and corporate tax got a separate page. It's a big subject, so we split it into 9 short topics. You don't have to read all of them to find yours.",
      ] },
      { heading: "A homepage you can play with", paragraphs: [
        "Next to the main message there's a panel. Pick your company type, move the revenue slider, choose a profit margin, and it changes as you click.",
        "It's an illustration. It isn't a tax tool, and the page tells you that too.",
      ] },
      { heading: "Easy to contact", paragraphs: [
        "You're never more than 1 click from WhatsApp, because the link's on all 7 pages. If you'd rather write, the contact form only needs your name and email.",
        "What if your message doesn't go through? You won't lose it. You'll see a ready email and a WhatsApp link instead. The same page has the phone number, the office hours and answers to 4 common questions.",
      ] },
      { heading: "Planning your own website?", paragraphs: [
        "Start with the 5 questions your customers ask you most. Give each main service its own space, use the words they'd use, and put a way to reach you right next to it. If you get stuck, send us your 5 questions and we'll start from there.",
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
    ctaDescription: "Send us your floor plan, the number of staff and your moving date.",
    ctaHref: "/contact/",
    ctaLabel: "Discuss your new office",
    sections: [
      { heading: "Start with the floor plan", paragraphs: [
        "The ceiling is your deadline. Most of your cables run above it, and once it's closed, one forgotten camera means opening it again. So mark the IT on the same drawing as your desks.",
        "We'll use one example all the way through: an office for 20 people with 2 meeting rooms. Your numbers won't be the same, but you can count them the same way.",
      ] },
      { heading: "What to do, and when", paragraphs: [
        { table: { name: "Office move IT tasks by stage", columns: ["What you do", "Why then"], rows: [
          { label: "Floor plan", values: ["Mark your desks, printers, cameras, doors and rack", "Moving a point on paper costs you nothing"] },
          { label: "Early", values: ["Order your internet line. Ask building management about permits", "They set the dates, you don't"] },
          { label: "Before the ceiling closes", values: ["Run and test your cables", "You can still reach the routes"] },
          { label: "Before furniture", values: ["Fit the rack, Wi-Fi, cameras and door readers", "There's room for ladders"] },
          { label: "Before moving day", values: ["Test everything on the list below", "You find the problems, not your staff"] },
        ] } },
      ] },
      { heading: "1. Internet line", paragraphs: [
        "Call your provider, e& (formerly Etisalat) or du, as soon as you've got the new address. You can't rush this one later. Ask them:",
        { list: ["Is our building ready for the speed we need?", "When can you install it?", "Where does the line come into our office?", "Can we keep our landline numbers?"] },
        "Does your work stop when the internet does? Then you'll want a second connection, ideally from the other provider if your building allows it.",
      ] },
      { heading: "2. Network cabling", paragraphs: [
        "Most people count the desks and stop there. Here's the full count for our 20-person example:",
        { table: { name: "Network points for a 20-person office", columns: ["Points", "How we counted"], rows: [
          { label: "Desks", values: ["20", "1 for each person"] },
          { label: "Printers", values: ["3", "1 each"] },
          { label: "Meeting rooms", values: ["4", "2 rooms, 2 points each"] },
          { label: "Wi-Fi", values: ["4", "4 access points"] },
          { label: "Cameras", values: ["4", "4 cameras"] },
          { label: "Doors", values: ["2", "Main entrance and server room"] },
          { label: "Spare", values: ["8", "For the people you'll hire next"] },
          { label: "Total", values: ["45", "Fits 2 patch panels with 24 ports each"] },
        ] } },
        "So 20 desks became 45 points. If you'd ordered 20, you'd be calling the cabling team back in your first week.",
        "Watch the distance too. Cat6 and Cat6A both stop at 100 m, so if your floor is long, you may need a second rack or a fiber link.",
        { before: "Whoever does the work, ask them to test and label every point. In our ", linkText: "structured cabling jobs", href: "/elv-services/structured-cabling/", after: ", we test each link with a Fluke tester and you get the results." },
      ] },
      { heading: "3. Network rack", paragraphs: [
        "Don't put it in the store room. It'll end up behind the boxes, it'll get hot, and you won't reach it when something fails. Give it power, cooling and enough space to open both doors.",
        { before: "We've written a separate guide to ", linkText: "planning your network rack", href: "/insights/planning-a-maintainable-network-rack/", after: "." },
      ] },
      { heading: "4. Wi-Fi", paragraphs: [
        "One router at reception won't cover 20 people behind concrete walls and glass meeting rooms. That's why our example has 4 access points. Mark yours on the plan, then walk around with your phone when the furniture's in and check the signal.",
        { before: "Give your visitors their own Wi-Fi, so they can't reach your files or printers. We set that up as part of your ", linkText: "office network", href: "/it-services/networking/", after: "." },
      ] },
      { heading: "5. Phones", paragraphs: [
        "Who really needs a desk phone? Reception does. Sales probably does. You may be fine with an app on your mobile. In our 20-person office, 6 desk phones could be enough.",
        { before: "We install ", linkText: "6 IP phones for AED 2,500", href: "/elv-services/ip-telephony/", after: ", and that includes the phones. VAT applies where applicable." },
      ] },
      { heading: "6. Cameras", paragraphs: [
        "Stand at your entrance and ask yourself what you'd want to see on a recording. It's usually 4 things: the faces at the door, the reception desk, the store room and the server room. Then decide who's allowed to watch, and how many days you'll keep the recordings.",
        { before: "Before you order your ", linkText: "CCTV system", href: "/elv-services/cctv/", after: ", ask building management which approvals you need." },
      ] },
      { heading: "7. Door access", paragraphs: [
        "You don't need a reader on every door. We've counted 2 in our example, the main entrance and the server room. If you keep salaries or contracts on paper, add the finance room.",
        "Talk to your door supplier before they order the doors. A glass door doesn't take the same lock as a wooden one, and we'll need to get a cable to it. Ask them how each door opens in a fire or a power cut.",
        { before: "Your staff can use a card, a PIN, a fingerprint or their face. You'll find the options on our ", linkText: "access control page", href: "/elv-services/access-control/", after: "." },
      ] },
      { heading: "8. Computers and server", paragraphs: [
        "Before you unplug anything:",
        { ordered: true, list: ["Back up everything, then restore 1 file to check that it works.", "Take photos of your rack and cables.", "Put a name on each computer.", "Write down your internet, printer and shared folder settings.", "Wipe the company data from anything you're leaving behind."] },
        { before: "Your server needs its own plan. Who's moving it? When does it go off? How will you know it's fine afterward? We can help you with the ", linkText: "server setup", href: "/it-services/server-installation/", after: "." },
      ] },
      { heading: "Test this before your staff arrive", paragraphs: [
        { list: ["Internet, on a cable and on Wi-Fi, in every room", "Printing and scanning from 2 or 3 computers", "Your email and shared files", "A call in and a call out", "Each camera, live and recorded", "Each door, with a real staff card", "A Teams or Zoom call from your meeting room"] },
      ] },
      { heading: "Get these before you sign off the work", paragraphs: [
        { list: ["Test results for all your network points", "Labels on your outlets and your rack", "A drawing that shows where each point goes", "The logins for your equipment", "Your warranty details in writing", "A name and number for when something stops working"] },
        "You can use 5 different suppliers if you like. Just give 1 person the full plan, or your cabling team will finish on Tuesday and hear about the cameras on Wednesday.",
        { before: "If you'd rather make one call, we do the cabling, network, phones, CCTV, door access and IT support for offices in Dubai and across the UAE. After you've moved, our ", linkText: "IT AMC", href: "/it-services/it-amc/", after: " gives your team one number to call." },
      ] },
    ],
    faqs: [
      { question: "When should we start planning the IT for a new office?", answer: "When you're drawing the floor plan. Your internet line and your cabling usually decide the schedule, so start with those 2." },
      { question: "Can we use the cabling that's already in the office?", answer: "Sometimes. Ask us or your own IT team to test it first, then count the points. If you need 45 and you've got 20, you'll still have work to do." },
      { question: "Can we move without stopping work?", answer: "Often, yes. Test the new office first. Move your computers on Friday evening, check them on Saturday, and you've still got Sunday to fix what doesn't work before Monday." },
      { question: "Do we need new Wi-Fi equipment?", answer: "Maybe not. Try what you've got first, but check the signal in every room. Your new walls won't be the same as your old ones." },
    ],
    references: [],
    relatedLinks: [
      { title: "Structured cabling in Dubai", href: "/elv-services/structured-cabling/" },
      { title: "Access control systems", href: "/elv-services/access-control/" },
      { title: "Cat6 or Cat6A for your office", href: "/insights/cat6-vs-cat6a-structured-cabling/" },
    ],
  },
];
