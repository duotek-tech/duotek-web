export type CarePlan = {
  slug: string; name: string; price: number; audience: string; inclusions: string[]; responseTarget?: string; recommended?: boolean;
};

type CarePlanGroup = { title: string; intro: string; servicePath: string; plans: CarePlan[] };

/** Monthly care plans, keyed by the service code of the page that shows them. */
export const carePlanGroups: Record<string, CarePlanGroup> = {
  A: {
    title: "IT Care",
    intro: "Three monthly IT support plans, sized by the number of users and computers in your office.",
    servicePath: "/it-services/it-amc/",
    plans: [
      {
        slug: "it-care-basic", name: "Basic Care", price: 250, audience: "For small offices that need everyday IT support.",
        inclusions: ["Up to 5 users / 5 computers", "Remote IT support", "1 on-site visit per month", "Printer, email and basic network support"],
      },
      {
        slug: "it-care-standard", name: "Standard Care", price: 450, audience: "For growing offices that use Microsoft 365.", recommended: true,
        inclusions: ["Up to 10 users / 10 computers", "Remote IT support", "2 on-site visits per month", "Microsoft 365 and network support", "Monthly maintenance report"],
      },
      {
        slug: "it-care-premium", name: "Premium Care", price: 750, audience: "For offices that also run a server and firewall.",
        inclusions: ["Up to 20 users / 20 computers", "Priority IT support", "4 on-site visits per month", "Server and firewall support", "Backup status checks", "Monthly service report"],
      },
    ],
  },
  E: {
    title: "3CX Care",
    intro: "Three monthly support plans for an existing 3CX phone system, from basic checks to advanced call flows.",
    servicePath: "/elv-services/3cx/",
    plans: [
      {
        slug: "3cx-care-basic", name: "Basic 3CX Care", price: 250, audience: "For offices with a simple 3CX setup.",
        inclusions: ["Remote technical support during agreed business hours", "3CX system health check", "Basic extension configuration support", "Basic inbound / outbound call troubleshooting", "One scheduled maintenance check per month"],
        responseTarget: "within 1 business day",
      },
      {
        slug: "3cx-care-standard", name: "Standard 3CX Care", price: 450, audience: "For teams that change extensions and call routing.", recommended: true,
        inclusions: ["All services included in Basic package", "Extension creation, modification and deletion", "IVR, business hours and call routing configuration", "SIP Trunk connectivity troubleshooting", "Backup configuration and status checks", "Up to two scheduled maintenance checks per month"],
        responseTarget: "within 8 business hours",
      },
      {
        slug: "3cx-care-premium", name: "Premium 3CX Care", price: 750, audience: "For teams that rely on call queues and ring groups.",
        inclusions: ["All services included in Standard package", "Priority remote technical support", "Call queue and ring group management", "Advanced call flow configuration support", "Failover configuration review", "Monthly system health and service report", "Up to four scheduled maintenance checks per month"],
        responseTarget: "within 4 business hours",
      },
    ],
  },
};

export const carePlanSmallPrint =
  "Indicative monthly prices. Final pricing is confirmed after a site review. VAT applies where applicable. Licenses, subscriptions, hardware, call charges and new installations are quoted separately. Response targets are acknowledgement times during support hours, not guaranteed resolution times.";

export function carePlanBySlug(slug: string) {
  for (const group of Object.values(carePlanGroups)) {
    const plan = group.plans.find((item) => item.slug === slug);
    if (plan) return { ...plan, group: group.title, servicePath: group.servicePath };
  }
  return undefined;
}

/** One sentence part listing every plan price in a group, so page text always matches the plan cards. */
export function carePlanPriceSummary(serviceCode: string) {
  const plans = carePlanGroups[serviceCode].plans.map((plan) => `${plan.name} from AED ${plan.price} a month (${plan.inclusions[0].replace(/^Up to/, "up to")})`);
  return `${plans.slice(0, -1).join(", ")} and ${plans.at(-1)}`;
}
