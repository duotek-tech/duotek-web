# Conversion tracking plan

All events require analytics consent and the exact production host. The event wrapper appends `page_path`; submitted form values are never sent.

| Event | Trigger | Parameters | Lead/key-event treatment |
|---|---|---|---|
| `page_view` | One App Router pathname change; automatic config page view disabled | `page_title`, `page_location`, `page_path`, `page_referrer` | Not a key event |
| `consultation_click` | Consultation control opens the dialog | `service_name`, `service_category`, `cta_location`, `page_path` | Click intent only; not a lead |
| `form_start` | First focus in sales/site-survey/careers form | `form_type`, `service_name`, `service_category`, `page_path` | Not a key event |
| `generate_lead` | Web3Forms success response for consultation or site survey | `form_type` (`consultation` or `site_survey_request`), `service_name`, `service_category`, `page_path` | Mark as sales key event in GA4 after verifying arrival |
| `careers_application_submit` | Web3Forms success response for career form | `form_type=careers_application`, `page_path` | Separate recruitment conversion; do not combine with sales leads |
| `phone_click` | `tel:` interaction | `cta_location`, `page_path` | Contact intent only |
| `email_click` | `mailto:` interaction | `cta_location`, `page_path` | Contact intent only |
| `whatsapp_click` | WhatsApp outbound link | `cta_location`, `page_path` | Outbound click only, not confirmed enquiry |
| `software_outbound_click` | Link to `software.duotek.ae` | `cta_location`, `page_path` | Outbound referral only |

There is deliberately no second `site_survey_request` event for the same successful submission; survey identity is captured in `generate_lead.form_type`. Failed validation, API failures, modal opens, CTA clicks and page visits do not emit `generate_lead`. A `submitting` ref suppresses duplicate submits before the network request resolves.

No name, email, phone or message is included in event parameters. The selected service is user-provided category data only. The service-detail consultation dialog now retains an option for its specific service title even when that title differs from the shorter navigation label; the service category is carried into the event.

Account-level key-event configuration, Realtime verification and internal-IP filters require GA4 access and remain blocked.
