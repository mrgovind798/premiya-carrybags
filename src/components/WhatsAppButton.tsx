import { MessageCircle } from "lucide-react";
import { company, whatsappLink } from "../config/company";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={company.cta.whatsapp}
      className="fixed bottom-6 right-5 z-40 hidden items-center justify-center rounded-full bg-forest p-4 text-paper shadow-lg shadow-forest/30 transition-transform hover:scale-105 sm:flex md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2} />
    </a>
  );
}
