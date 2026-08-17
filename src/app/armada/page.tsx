import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/container";
import { FleetGrid } from "@/components/fleet/fleet-grid";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "@/components/ui/buttons";

export const metadata: Metadata = {
  title: "Armada",
  description: `Daftar armada rental mobil ${siteConfig.location.city}: city car, MPV, SUV, dan premium. Cek harga dan ketersediaan.`,
};

export default function ArmadaPage() {
  const waUrl = createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    defaultInquiryMessage(siteConfig.brand.name)
  );

  return (
    <div className="bg-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeading
          eyebrow="Armada"
          title="Pilihan Armada Kami"
          description={`Temukan kendaraan yang cocok untuk kebutuhan Anda. Jika tidak menemukan, hubungi kami.`}
        />
        <div className="mt-10">
          <FleetGrid />
        </div>
        <div className="mt-14 rounded-2xl bg-primary p-8 text-center">
          <h2 className="text-xl font-bold text-white">Butuh rekomendasi mobil?</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Ceritakan kebutuhan Anda, kami bantu pilihkan armada yang tepat.
          </p>
          <div className="mt-5 flex justify-center">
            <WhatsAppLink href={waUrl}>Tanya via WhatsApp</WhatsAppLink>
          </div>
        </div>
      </Container>
    </div>
  );
}