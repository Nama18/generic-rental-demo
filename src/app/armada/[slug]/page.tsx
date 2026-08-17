import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Users, Cog, Fuel, CalendarDays, ShieldCheck, FileCheck2 } from "lucide-react";
import { vehicles, getVehicle, formatIDR } from "@/data/vehicles";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/container";
import { WhatsAppLink, CtaLink } from "@/components/ui/buttons";
import { VehicleVisual } from "@/components/fleet/vehicle-visual";

export function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return {};
  return {
    title: vehicle.name,
    description: vehicle.description,
  };
}

const conditions = [
  "Syarat berlaku: KTP asli dan deposit sesuai ketentuan.",
  "Batas pemakaian dan kilometer sesuai ketentuan sewa.",
  "Biaya pengantaran, overtime, dan bahan bakar dihitung sesuai ketentuan.",
  "Detail lengkap dikonfirmasi langsung oleh tim kami.",
];

export default async function VehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const waUrl = createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Halo ${siteConfig.brand.name},\n\nSaya ingin menanyakan ketersediaan dan harga ${vehicle.name} (${vehicle.category}).\n\nTanggal: [TANGGAL]\nDurasi: [DURASI]\nLayanan: [LEPAS KUNCI / DENGAN DRIVER]\n\nMohon informasi ketersediaan dan harga.`
  );

  const specs = [
    vehicle.seats ? { icon: Users, label: `${vehicle.seats} Seats` } : null,
    vehicle.transmission ? { icon: Cog, label: `Transmisi ${vehicle.transmission}` } : null,
    vehicle.fuel ? { icon: Fuel, label: `Bahan Bakar ${vehicle.fuel}` } : null,
    vehicle.year ? { icon: CalendarDays, label: `Tahun ${vehicle.year}` } : null,
  ].filter(Boolean) as { icon: typeof Users; label: string }[];

  const prices = [
    vehicle.priceDaily ? { label: "24 Jam", value: formatIDR(vehicle.priceDaily) } : null,
    vehicle.priceWeekly ? { label: "7 Hari", value: formatIDR(vehicle.priceWeekly) } : null,
    vehicle.priceMonthly ? { label: "30 Hari", value: formatIDR(vehicle.priceMonthly) } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="bg-surface">
      <Container className="py-10 lg:py-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-muted">
          <Link href="/" className="hover:text-primary">
            Beranda
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <Link href="/armada" className="hover:text-primary">
            Armada
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <span className="text-primary">{vehicle.name}</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <VehicleVisual vehicle={vehicle} className="rounded-2xl" />

          <div>
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-3xl font-black tracking-tight text-primary sm:text-4xl">
                {vehicle.name}
              </h1>
              <span className="shrink-0 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                {vehicle.category}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              {specs.map((s) => (
                <span
                  key={s.label}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm text-primary"
                >
                  <s.icon className="h-4 w-4 text-muted" aria-hidden /> {s.label}
                </span>
              ))}
            </div>

            {prices.length > 0 ? (
              <div className="mt-6 grid grid-cols-3 gap-3">
                {prices.map((p) => (
                  <div key={p.label} className="rounded-xl border border-neutral-200 bg-white p-4 text-center">
                    <p className="text-xs uppercase tracking-wider text-muted">{p.label}</p>
                    <p className="mt-1 text-sm font-bold text-primary">{p.value}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm font-medium text-muted">
                Hubungi kami untuk harga terbaru.
              </p>
            )}

            {vehicle.description ? (
              <p className="mt-6 leading-relaxed text-muted">{vehicle.description}</p>
            ) : null}

            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">
                Layanan Tersedia
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {vehicle.services.map((s) => (
                  <span key={s} className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1.5 text-sm font-medium text-primary">
                    <ShieldCheck className="h-4 w-4 text-accent" aria-hidden /> {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppLink href={waUrl} className="flex-1">
                Booking via WhatsApp
              </WhatsAppLink>
              <CtaLink href="/armada" variant="outline" className="flex-1">
                Lihat Armada Lain
              </CtaLink>
            </div>
          </div>
        </div>

        {/* Rental conditions */}
        <section className="mt-14 rounded-2xl border border-neutral-200 bg-white p-8">
          <h2 className="text-xl font-bold text-primary">Syarat &amp; Ketentuan Sewa</h2>
          <ul className="mt-4 space-y-3">
            {conditions.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-muted">
                <FileCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">
            Harga dan ketersediaan kendaraan dapat berubah. Silakan hubungi kami untuk mendapatkan harga terbaru.
          </p>
        </section>
      </Container>
    </div>
  );
}