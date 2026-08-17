import type { SVGProps } from "react";
import { company, mailLink, telLink, whatsappLink } from "../config/company";

function InstagramGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <path d="M15 8h-2a2 2 0 0 0-2 2v10M9 13h4" />
      <rect x="3" y="3" width="18" height="18" rx="4" />
    </svg>
  );
}

function LinkedinGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <line x1="7.5" y1="10.5" x2="7.5" y2="16.5" />
      <circle cx="7.5" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M11.5 16.5v-4a2 2 0 0 1 4 0v4" />
      <line x1="11.5" y1="10.7" x2="11.5" y2="16.5" />
    </svg>
  );
}

const columns = [
  {
    title: "Products",
    links: ["Paper Bags", "Non-Woven Bags", "Custom Printed Bags", "Eco-Friendly Bags", "Gift Bags", "Garment Bags"],
    hrefs: "#products",
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Manufacturing", href: "#manufacturing" },
      { label: "Quality", href: "#products" },
      { label: "Industries", href: "#industries" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-forest-dark pb-28 pt-16 text-paper/80 sm:pb-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-2xl font-semibold text-paper">{company.shortName.toUpperCase()}</span>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50">
              {company.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/60">
              Custom carry-bag manufacturing for businesses across Faridabad and Delhi-NCR.
            </p>
            <div className="mt-5 flex gap-3">
              <a href={company.social.instagram} aria-label="Instagram" className="rounded-sm border border-paper/15 p-2 hover:border-bronze-light hover:text-bronze-light">
                <InstagramGlyph className="h-4 w-4" />
              </a>
              <a href={company.social.facebook} aria-label="Facebook" className="rounded-sm border border-paper/15 p-2 hover:border-bronze-light hover:text-bronze-light">
                <FacebookGlyph className="h-4 w-4" />
              </a>
              <a href={company.social.linkedin} aria-label="LinkedIn" className="rounded-sm border border-paper/15 p-2 hover:border-bronze-light hover:text-bronze-light">
                <LinkedinGlyph className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-paper/50">Products</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {columns[0].links.map((l) => (
                <li key={l as string}>
                  <a href="#products" className="text-paper/70 hover:text-paper">
                    {l as string}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-paper/50">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {columns[1].links.map((l) => {
                const item = l as { label: string; href: string };
                return (
                  <li key={item.label}>
                    <a href={item.href} className="text-paper/70 hover:text-paper">
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wide text-paper/50">Support</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#quote" className="text-paper/70 hover:text-paper">Request Quote</a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-paper/70 hover:text-paper">WhatsApp</a>
              </li>
              <li>
                <a href={telLink()} className="text-paper/70 hover:text-paper">Call Us</a>
              </li>
              <li>
                <a href={mailLink()} className="text-paper/70 hover:text-paper">{company.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-paper/10 pt-6 text-xs text-paper/50">
          © 2026 {company.name}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
