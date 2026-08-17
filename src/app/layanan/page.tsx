import type { Metadata } from "next";
import { Car } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";
import { Container, SectionHeading } from "@/components/ui/container";
import { WhatsAppLink } from "@/components/ui/buttons";

export const metadata: Metadata = {
  title: "Layanan",
  description: `Layanan rental mobil ${siteConfig.location.city}: lepas kunci, dengan driver, harian, mingguan, bulanan, city tour, airport transfer, dan corporate.`,
};

export default function LayananPage() {
  const waUrl = createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    defaultInquiryMessage(siteConfig.brand.name)
  );

  return (
    <div className="bg-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeading
          eyebrow="Layanan"
          title="Layanan Rental Mobil"
          description="Pilih layanan yang paling sesuai dengan kebutuhan Anda."
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.slug} className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent">
                <Car className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="mt-4 text-lg font-bold text-primary">{s.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.description}</p>
              <a
                href={createWhatsAppUrl(
                  siteConfig.contact.whatsapp,
                  `Halo ${siteConfig.brand.name}, saya ingin menanyakan layanan ${s.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-[#25D366] text-sm font-semibold text-white transition-colors hover:bg-[#1fb958]"
              >
                Tanya Layanan
              </a>
            </div>
          ))}
        </div>
        <div className="mt-14 rounded-2xl bg-primary p-8 text-center">
          <h2 className="text-xl font-bold text-white">Layanan tidak ada di daftar?</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Hubungi kami, kami akan bantu cari solusinya.
          </p>
          <div className="mt-5 flex justify-center">
            <WhatsAppLink href={waUrl}>Tanya via WhatsApp</WhatsAppLink>
          </div>
        </div>
      </Container>
    </div>
  );
}