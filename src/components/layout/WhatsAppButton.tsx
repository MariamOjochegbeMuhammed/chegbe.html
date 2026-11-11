import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with XYZ.Ltd on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-110 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
    </a>
  );
}
