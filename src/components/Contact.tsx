import { MapPin, Phone, Mail, Globe, MessageCircle } from "lucide-react";
import { company, mailLink, telLink, whatsappLink } from "../config/company";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Contact" title="Talk to Our Team" />

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="rounded-sm border border-line p-7 sm:p-9">
            <h3 className="font-display text-xl font-semibold text-ink">{company.name}</h3>
            <p className="mt-1 text-sm text-ink-soft">
              {company.location.city}, {company.location.state}, {company.location.country}
            </p>

            <ul className="mt-7 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-forest" />
                <span className="text-ink-soft">{company.location.addressLine}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-[18px] w-[18px] shrink-0 text-forest" />
                <a href={telLink()} className="text-ink hover:text-forest">
                  {company.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-[18px] w-[18px] shrink-0 text-forest" />
                <a href={mailLink()} className="text-ink hover:text-forest">
                  {company.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="h-[18px] w-[18px] shrink-0 text-forest" />
                <span className="text-ink-soft">{company.contact.website}</span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-3 text-sm font-semibold text-paper hover:bg-forest-light"
              >
                <MessageCircle className="h-4 w-4" />
                {company.cta.whatsapp}
              </a>
              <a
                href={telLink()}
                className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-5 py-3 text-sm font-semibold text-ink hover:border-forest hover:text-forest"
              >
                <Phone className="h-4 w-4" />
                {company.cta.call}
              </a>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-line bg-paper-warm text-center">
            <MapPin className="h-7 w-7 text-forest" strokeWidth={1.5} />
            <p className="text-sm font-medium text-ink-soft">Map location — to be added</p>
            <p className="max-w-xs px-6 text-xs text-ink-soft/80">
              Placeholder for an embedded Google Maps location once the unit address is confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
