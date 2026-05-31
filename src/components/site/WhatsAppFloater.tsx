import { MessageCircle } from "lucide-react";
import { WHATSAPP } from "./Navbar";

export function WhatsAppFloater() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-white shadow-elegant transition-transform hover:-translate-y-0.5"
      style={{ backgroundColor: "var(--whatsapp)" }}
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">Reservar por WhatsApp</span>
    </a>
  );
}
