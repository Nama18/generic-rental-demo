import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";

export function StickyWhatsApp() {
  const url = createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    defaultInquiryMessage(siteConfig.brand.name)
  );
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:hidden"
      aria-label="Booking via WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}