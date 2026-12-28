import type { CompareTableData } from "@/components/ui/compare-table";

type Heading = { label: string; title: string; accent: string; copy?: string };
type GuideItem = { title?: string; text: string };

export type GuideBlock =
  | (Heading & { kind: "steps"; items: Array<{ title: string; text: string }> })
  | (Heading & CompareTableData & { kind: "table"; note?: string; link?: { text: string; href: string } })
  | (Heading & { kind: "price"; name: string; amount: number; unit: string; listLabel: string; items: string[]; note: string })
  | (Heading & { kind: "list"; checks?: string[]; aside: { label: string; title?: string; items: GuideItem[] } });

/** The published IP phone offer. The articles use it too, so change the price only here. */
export const ipPhoneOffer = { phones: 6, price: 2500 };

/** Extra sections for a service page: how the work runs, how the options compare, where it is used. Keyed by service code; "software" is the /software/ page. */
export const serviceGuides: Record<string, GuideBlock[]> = {
  A: [
    {
      kind: "steps", label: "IT AMC / Getting started", title: "How an IT AMC", accent: "starts.",
      items: [
        { title: "Share your setup", text: "Tell us your users, computers, servers and office location." },
        { title: "Site review", text: "We check the equipment, the network and any problems you already have." },
        { title: "Written scope", text: "You get the price, visits, support hours and exclusions in writing." },
        { title: "Set up", text: "We list the covered equipment and agree how your staff ask for help." },
        { title: "Support", text: "Your staff get remote help, and engineers visit on the agreed schedule." },
        { title: "Adjust", text: "We update the agreement when your team, equipment or office changes." },
      ],
    },
    {
      kind: "table", label: "IT AMC / Compare", title: "Yearly contract or", accent: "pay per visit?", name: "IT AMC and pay-per-visit support compared",
      copy: "Both can work. The right choice depends on how much an IT problem costs you in lost working time.",
      columns: ["IT AMC", "Pay per visit"],
      rows: [
        { label: "How you pay", values: ["An agreed price for an agreed scope", "A separate charge each time you call"] },
        { label: "Preventive checks", values: ["Planned visits and checks are part of the agreement", "Usually none, unless you book one"] },
        { label: "When something breaks", values: ["You call a team that already has your system on record", "The engineer may need to learn your setup first"] },
        { label: "Records", values: ["Issues, changes and equipment are recorded over time", "Often limited to a sheet for each job"] },
        { label: "Often suits", values: ["Offices where an IT problem stops people working", "Very small offices with few devices and rare problems"] },
      ],
      link: { text: "Read what to define in an IT maintenance contract", href: "/insights/it-amc-scope-for-dubai-businesses/" },
    },
  ],
  B: [
    {
      kind: "steps", label: "Structured cabling / Process", title: "How a cabling job", accent: "works.",
      items: [
        { title: "Survey", text: "We check the floor plan, network points, cable routes and ceiling access." },
        { title: "Design and quote", text: "You get the cable type, number of points and scope in writing." },
        { title: "Install", text: "We run the cables and fit the outlets and patch panels." },
        { title: "Fluke test", text: "We test the installed cable links with a Fluke tester and correct any that fail." },
        { title: "Label", text: "Outlets and patch panel ports get matching labels." },
        { title: "Handover", text: "We walk through the work and give you the test results and records." },
      ],
    },
    {
      kind: "table", label: "Structured cabling / Cable types", title: "Cat6, Cat6A or", accent: "fiber?", name: "Cable types compared",
      copy: "Many offices use more than one type. The right choice depends on distance, speed and the space available for cables.",
      columns: ["Cat6", "Cat6A", "Fiber"],
      rows: [
        { label: "Good for", values: ["Desks, phones, printers and most office devices", "Wi-Fi access points and areas that need 10 Gigabit", "Links between floors, buildings or network racks"] },
        { label: "1 Gigabit distance", values: ["Up to 100 m", "Up to 100 m", "Beyond 100 m, depending on the fiber type"] },
        { label: "10 Gigabit distance", values: ["Shorter runs only", "Up to 100 m", "Beyond 100 m, depending on the fiber type"] },
        { label: "Space needed", values: ["Thinner and easier to route", "Often thicker, so it needs more pathway space", "Thin, but needs care at bends"] },
        { label: "Powers devices (PoE)", values: ["Yes", "Yes", "No, devices need separate power"] },
      ],
      link: { text: "Read our Cat6 and Cat6A guide", href: "/insights/cat6-vs-cat6a-structured-cabling/" },
    },
    {
      kind: "list", label: "Structured cabling / Handover", title: "Your handover", accent: "pack.",
      checks: [
        "Fluke test results for the installed cable links",
        "Labels on outlets and patch panel ports",
        "Project records agreed in your quotation",
        "Warranty details for any active components we supply",
      ],
      aside: {
        label: "Warranty", title: "What is covered.",
        items: [
          { text: "Active components we supply, such as network switches, come with a warranty. Ask us for the period when you request a quotation." },
          { text: "Cables, outlets and patch panels are passive components. Ask us what applies to them before you approve the quotation." },
        ],
      },
    },
  ],
  D: [
    {
      kind: "price", label: "IP telephony / Price", title: "IP phone installation", accent: "price.",
      copy: "Business calling for UAE offices, priced for 6 IP phones.",
      name: "IP phone installation", amount: ipPhoneOffer.price, unit: `${ipPhoneOffer.phones} IP phones`, listLabel: "The 6 phones are included. We also handle:",
      items: ["IP phone setup and extensions", "SIP and 3CX configuration", "Call routing and testing"],
      note: "VAT applies where applicable. Need more or fewer phones? Tell us how many and we will send you a quotation. Ask us about cabling, phone lines and licenses before you order.",
    },
    {
      kind: "table", label: "IP telephony / Options", title: "On-site or", accent: "cloud phone system?", name: "On-site and cloud phone systems compared",
      copy: "Both can work with desk phones and phone apps. The main difference is where the system runs and who looks after it.",
      columns: ["On-site system", "Cloud system"],
      rows: [
        { label: "Where it runs", values: ["On equipment in your office", "In a data center, reached over the internet"] },
        { label: "How you pay", values: ["Usually more at the start, because you buy the equipment", "Usually less at the start, with regular fees"] },
        { label: "If the internet stops", values: ["Calls between office phones can continue. Outside calls depend on how your lines are delivered", "Office phones may stop, but calls can often move to mobile apps"] },
        { label: "Looking after it", values: ["You or your support company maintain the equipment", "The provider maintains the platform. You still manage users and phones"] },
        { label: "Often suits", values: ["Offices with many phones in one place", "Teams in several places or working remotely"] },
      ],
      note: "In the UAE, internet calling services must come from a licensed telecom provider or be approved by the regulator, TDRA. Check this with your provider before you choose.",
      link: { text: "See our 3CX phone system service", href: "/elv-services/3cx/" },
    },
    {
      kind: "steps", label: "IP telephony / Process", title: "How we set up", accent: "your phones.",
      items: [
        { title: "Review", text: "We list your users, numbers, current phones and working hours." },
        { title: "Call plan", text: "We agree who answers, the menu options and what happens after hours." },
        { title: "Network check", text: "We check that the cabling, switches, internet and power suit the phones." },
        { title: "Set up", text: "We configure the extensions, phones and the line from your telecom provider." },
        { title: "Test and switch", text: "We test incoming and outgoing calls before you move to the new system." },
        { title: "Show your team", text: "We show staff how to use the phones and where to ask for changes." },
      ],
    },
  ],
  F: [
    {
      kind: "table", label: "CCTV / Camera types", title: "Dome, bullet, turret", accent: "or PTZ?", name: "CCTV camera types compared",
      copy: "Most sites use a mix. For example, dome cameras inside and bullet cameras outside.",
      columns: ["Dome", "Bullet", "Turret", "PTZ"],
      rows: [
        { label: "Works well for", values: ["Offices, receptions and corridors", "Outside walls, gates and parking areas", "Shops, offices and covered entrances", "Large open areas such as yards and warehouses"] },
        { label: "Strong point", values: ["Discreet, and hard to see where it points", "Easy to notice, which can discourage intruders", "No dome cover, so less glare at night", "Can turn, tilt and zoom in"] },
        { label: "Watch out for", values: ["Dust or scratches on the cover can blur the picture", "Can be knocked or turned, so mount it out of reach", "Easier to turn by hand than a dome", "Records only where it is pointing, so add fixed cameras too"] },
      ],
      note: "PTZ stands for pan, tilt and zoom.",
    },
    {
      kind: "steps", label: "CCTV / Process", title: "How we install", accent: "CCTV.",
      items: [
        { title: "Survey", text: "We look at the entrances, blind spots, lighting and cable routes." },
        { title: "Design and quote", text: "We plan the camera positions and recording storage, then send you a written quotation." },
        { title: "Install", text: "We run the cables and fit the cameras, recorder and network switch." },
        { title: "Set up", text: "We set the recording schedule and secure viewing on your phone or PC." },
        { title: "Test", text: "We check each camera view, the recording and the playback." },
        { title: "Handover", text: "We show you how to find recordings and give you the records." },
      ],
    },
  ],
  software: [
    {
      kind: "list", label: "Software / Examples", title: "What we can", accent: "build for you.",
      copy: "Custom software makes sense when ready-made tools no longer fit the way you work. Common signs:",
      checks: [
        "Staff type the same details into two systems",
        "Important work lives in spreadsheets and WhatsApp messages",
        "Customers call or email for things they could check online",
        "Managers wait for someone to put a report together",
      ],
      aside: {
        label: "Typical projects", title: "Software for customers and staff.",
        items: [
          { title: "Customer portals", text: "Customers log in to see their orders, documents and requests." },
          { title: "Booking systems", text: "Customers pick a service and a time, and your team sees the booking." },
          { title: "Staff apps", text: "Attendance, shifts, leave requests and payslips on a phone." },
          { title: "Internal tools", text: "Approvals, job lists and reports in one place instead of many files." },
          { title: "Integrations", text: "Your CRM, ERP and payment system share the same information." },
        ],
      },
    },
    {
      kind: "steps", label: "Software / Process", title: "How a software project", accent: "works.",
      items: [
        { title: "Talk", text: "Tell us the problem, who will use the software and the systems you have." },
        { title: "Scope and quote", text: "We agree the features and connections. You get a quotation and a delivery schedule." },
        { title: "Design", text: "We design the screens, and you approve them before we build." },
        { title: "Build", text: "We build the approved design and connect the systems in scope." },
        { title: "Test", text: "We test on phones, tablets and computers, and correct what we find." },
        { title: "Launch and support", text: "We put it live and plan the ongoing support with you." },
      ],
    },
    {
      kind: "table", label: "Software / Compare", title: "Ready-made or", accent: "custom software?", name: "Ready-made and custom software compared",
      copy: "You do not always need custom software. If a ready-made tool does the job, it usually costs less to start.",
      columns: ["Ready-made software", "Custom software"],
      rows: [
        { label: "Cost", values: ["Lower at the start, with a monthly or yearly fee, often for each user", "Higher at the start, then hosting and support"] },
        { label: "Time to start", values: ["Often days or weeks", "Longer, because it is designed and built first"] },
        { label: "How it fits", values: ["You change your work to fit the software", "The software follows the way you work"] },
        { label: "Other systems", values: ["Connects only where the supplier offers it", "Planned around the systems you already use"] },
        { label: "Changes", values: ["The supplier decides what is added", "You decide what to add next"] },
        { label: "Often suits", values: ["Common jobs such as email, payroll and accounts", "Work that is special to your company, or several systems that must work together"] },
      ],
      link: { text: "Read how to connect a mobile app to your ERP and CRM", href: "/insights/connect-mobile-app-to-erp-crm-dubai/" },
    },
  ],
};
