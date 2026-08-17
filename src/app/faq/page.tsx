import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";
import { Container, SectionHeading } from "@/components/ui/container";
import { FaqAccordion } from "@/components/home/faq-accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Pertanyaan yang sering diajukan seputar rental mobil ${siteConfig.location.city}.`,
};

export default function FaqPage() {
  const waUrl = createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    defaultInquiryMessage(siteConfig.brand.name)
  );

  return (
    <div className="bg-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang Sering Diajukan"
          description="Belum menemukan jawaban? Hubungi kami langsung."
        />
        <div className="mt-10">
          <FaqAccordion />
        </div>
        <div className="mx-auto mt-12 max-w-xl rounded-2xl bg-primary p-8 text-center">
          <h2 className="text-lg font-bold text-white">Masih ada pertanyaan?</h2>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1fb958]"
          >
            Tanya via WhatsApp
          </a>
        </div>
      </Container>
    </div>
  );
}