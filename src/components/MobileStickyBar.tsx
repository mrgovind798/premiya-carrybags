import { Phone, MessageCircle, FileText } from "lucide-react";
import { company, telLink, whatsappLink } from "../config/company";

export function MobileStickyBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-paper/95 backdrop-blur sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <a href={telLink()} className="flex flex-col items-center gap-1 py-2.5 text-ink">
        <Phone className="h-5 w-5" strokeWidth={1.75} />
        <span className="text-[11px] font-medium">Call</span>
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-forest"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
        <span className="text-[11px] font-medium">WhatsApp</span>
      </a>
      <a href="#quote" className="flex flex-col items-center gap-1 bg-forest py-2.5 text-paper">
        <FileText className="h-5 w-5" strokeWidth={1.75} />
        <span className="text-[11px] font-medium">{company.cta.quote}</span>
      </a>
    </nav>
  );
}
