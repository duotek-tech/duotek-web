# SEO and GEO strategy

## Architecture and technical SEO

All application pages are statically rendered. A shared metadata helper sets page-specific titles, descriptions, canonicals, Open Graph and Twitter tags. Sitemap and robots are generated as static files. Service routes have build-time params and crawlable internal links. Apache rules canonicalize HTTPS/non-www, normalize old `.html` URLs and map recognized legacy service paths. Generated metadata and sitemap/canonical agreement are checked by `scripts/check-export.mjs`.

## Search intent map

| Intent theme | Primary page |
| --- | --- |
| IT infrastructure solutions Dubai | `/` |
| IT and ELV solutions Dubai | `/services/` |
| IT support / IT AMC Dubai | `/it-services/it-amc/` |
| Enterprise networking Dubai | `/it-services/networking/` |
| Server installation Dubai | `/it-services/server-installation/` |
| Business email solutions UAE | `/it-services/business-email/` |
| ELV systems Dubai | `/elv-services/` |
| Structured cabling Dubai | `/elv-services/structured-cabling/` |
| Network rack installation Dubai | `/elv-services/network-racks/` |
| IP telephony Dubai | `/elv-services/ip-telephony/` |
| 3CX solutions UAE | `/elv-services/3cx/` |
| CCTV installation Dubai | `/elv-services/cctv/` |
| Access control Dubai | `/elv-services/access-control/` |
| Smart automation Dubai | `/elv-services/smart-automation/` |

These are topic targets, not measured volume or ranking claims.

## GEO and structured data

Entity facts are centralized: Duotek Group, legal entity DUOTEK Information Technologies LLC, Dubai/UAE, established 2015, duotek.ae and software.duotek.ae. Answer-first descriptions and service FAQs explain offerings and geography directly. Organization/LocalBusiness, Service, BreadcrumbList and FAQPage JSON-LD are emitted from page data where applicable. No review markup or ranking guarantee is used.

No keyword-volume research or Search Console report was available for this implementation pass. Legacy URL mappings should be checked against current Search Console coverage before launch.
