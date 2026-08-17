import type { Metadata } from "next";
import { MapPin, Users } from "lucide-react";
import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { Container, SectionHeading } from "@/components/ui/container";
import { CtaLink } from "@/components/ui/buttons";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali ${siteConfig.brand.name}, layanan rental mobil di ${siteConfig.location.city}.`,
};

export default function TentangPage() {
  const { business, location, brand } = siteConfig;

  return (
    <div className="bg-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeading
          eyebrow="Tentang Kami"
          title={`Tentang ${brand.name}`}
          description="Partner terpercaya untuk kebutuhan rental mobil Anda."
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-6 text-base leading-relaxed text-muted">
          <p>
            {brand.name} adalah layanan rental mobil di {location.city} yang berfokus pada
            kenyamanan, transparansi harga, dan kemudahan proses booking. Kami membantu Anda
            menemukan kendaraan yang sesuai untuk kebutuhan harian, mingguan, bulanan, maupun
            kebutuhan corporate.
          </p>
          <p>
            Dengan pilihan armada yang beragam mulai dari city car, MPV, SUV, hingga unit premium,
            Anda dapat memilih lepas kunci atau dengan driver sesuai preferensi perjalanan.
          </p>
          {business.yearsOperating ? (
            <p>
              Kami telah beroperasi selama lebih dari {business.yearsOperating} tahun dan terus
              berkomitmen memberikan layanan terbaik.
            </p>
          ) : null}
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <MapPin className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="mt-4 text-lg font-bold text-primary">Lokasi &amp; Cakupan</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {location.address || "[BUSINESS_ADDRESS]"}, {location.city}
              {location.province ? `, ${location.province}` : ""}. Layanan tersedia untuk
              perjalanan di dalam dan luar kota sesuai kesepakatan.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Users className="h-5 w-5" aria-hidden />
            </div>
            <h2 className="mt-4 text-lg font-bold text-primary">Armada Kami</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {vehicles.length} tipe kendaraan yang dapat dipilih untuk berbagai kebutuhan
              perjalanan Anda.
            </p>
            <CtaLink href="/armada" variant="outline" className="mt-4">
              Lihat Armada
            </CtaLink>
          </div>
        </div>
      </Container>
    </div>
  );
}