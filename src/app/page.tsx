import Link from "next/link";
import { MapPin, Car, BadgeCheck, Wallet, ArrowRight, Sparkles } from "lucide-react";
import { siteConfig, demoMode } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { services } from "@/data/services";
import { pricing, priceDisclaimer } from "@/data/pricing";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";
import { Container, SectionHeading } from "@/components/ui/container";
import { CtaLink, WhatsAppLink } from "@/components/ui/buttons";
import { QuickBooking } from "@/components/home/quick-booking";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { VehicleCard } from "@/components/fleet/vehicle-card";

const waUrl = createWhatsAppUrl(
  siteConfig.contact.whatsapp,
  defaultInquiryMessage(siteConfig.brand.name)
);

const whyUs = [
  {
    icon: Car,
    title: "Pilihan Kendaraan Beragam",
    text: "Berbagai tipe mobil mulai city car, MPV, SUV, hingga premium.",
  },
  {
    icon: BadgeCheck,
    title: "Harga Transparan",
    text: "Harga sewa jelas di situs, tanpa biaya tersembunyi.",
  },
  {
    icon: Wallet,
    title: "Booking Mudah",
    text: "Cukup kirim pesan WhatsApp, tim kami bantu prosesnya.",
  },
  {
    icon: Sparkles,
    title: "Layanan Fleksibel",
    text: "Pilih lepas kunci atau dengan driver sesuai kebutuhan Anda.",
  },
];

const steps = [
  "Pilih Mobil",
  "Pilih Layanan",
  "Tentukan Tanggal",
  "Cek Ketersediaan",
  "Konfirmasi Harga",
  "Booking",
];

const trustMetrics = [
  siteConfig.business.yearsOperating
    ? { value: `${siteConfig.business.yearsOperating}+`, label: "Tahun Beroperasi" }
    : null,
  siteConfig.business.fleetCount
    ? { value: `${siteConfig.business.fleetCount}+`, label: "Pilihan Armada" }
    : null,
  siteConfig.business.rating
    ? { value: `${siteConfig.business.rating}/5`, label: "Rating Pelanggan" }
    : null,
  siteConfig.business.reviewCount
    ? { value: `${siteConfig.business.reviewCount}+`, label: "Review" }
    : null,
].filter(Boolean) as { value: string; label: string }[];

export default function Home() {
  return (
    <>
      {demoMode ? (
        <div className="bg-accent py-1.5 text-center text-xs font-semibold text-primary">
          Demo desain — data sampel. Belum situs resmi.
        </div>
      ) : null}

      {/* Hero */}
      <section className="bg-gradient-to-b from-surface to-white">
        <Container className="py-14 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                {siteConfig.brand.tagline}
              </p>
              <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
                Rental Mobil {siteConfig.location.city} untuk Setiap Perjalanan
              </h1>
              <p className="mt-5 max-w-lg text-lg text-muted">
                {siteConfig.brand.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CtaLink href="/armada" variant="dark">
                  Lihat Armada <ArrowRight className="h-4 w-4" aria-hidden />
                </CtaLink>
                <WhatsAppLink href={waUrl}>Booking via WhatsApp</WhatsAppLink>
              </div>
            </div>
            <QuickBooking />
          </div>
        </Container>
      </section>

      {/* Trust metrics */}
      {trustMetrics.length > 0 ? (
        <section className="border-y border-neutral-200 bg-white">
          <Container className="py-10">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {trustMetrics.map((m) => (
                <div key={m.label} className="text-center">
                  <p className="text-3xl font-black text-primary sm:text-4xl">{m.value}</p>
                  <p className="mt-1 text-sm text-muted">{m.label}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Popular fleet */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Armada"
            title="Pilihan Armada Terpopuler"
            description="Jelajahi kendaraan favorit pelanggan kami."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {vehicles.slice(0, 4).map((v) => (
              <VehicleCard key={v.slug} vehicle={v} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <CtaLink href="/armada" variant="outline">
              Lihat Semua Armada <ArrowRight className="h-4 w-4" aria-hidden />
            </CtaLink>
          </div>
        </Container>
      </section>

      {/* Services */}
      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Layanan"
            title="Layanan Kami"
            description="Berbagai pilihan layanan yang disesuaikan dengan kebutuhan perjalanan Anda."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.slug}
                href="/layanan"
                className="group rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-accent">
                  <Car className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-bold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Kenapa Kami"
            title="Kenapa Memilih Kami"
            description="Fokus pada kepercayaan, kejelasan, dan kemudahan."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((w) => (
              <div key={w.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <w.icon className="h-5 w-5" aria-hidden />
                </div>
                <h3 className="mt-4 text-lg font-bold text-primary">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Harga"
            title="Referensi Harga Sewa"
            description="Tarif harian, mingguan, dan bulanan untuk setiap armada."
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-300 text-xs uppercase tracking-wider text-muted">
                  <th className="px-4 py-3 font-semibold">Mobil</th>
                  <th className="px-4 py-3 font-semibold">24 Jam</th>
                  <th className="px-4 py-3 font-semibold">7 Hari</th>
                  <th className="px-4 py-3 font-semibold">30 Hari</th>
                  <th className="px-4 py-3 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pricing.map((row) => (
                  <tr key={row.slug} className="border-b border-neutral-200">
                    <td className="px-4 py-3 font-semibold text-primary">{row.name}</td>
                    <td className="px-4 py-3 text-muted">{row.daily ?? "-"}</td>
                    <td className="px-4 py-3 text-muted">{row.weekly ?? "-"}</td>
                    <td className="px-4 py-3 text-muted">{row.monthly ?? "-"}</td>
                    <td className="px-4 py-3">
                      <Link
                        href={createWhatsAppUrl(
                          siteConfig.contact.whatsapp,
                          `Halo ${siteConfig.brand.name}, saya ingin menanyakan harga sewa ${row.name}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#25D366] hover:underline"
                      >
                        Tanya
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-center text-xs text-muted">{priceDisclaimer}</p>
          <div className="mt-6 text-center">
            <CtaLink href="/harga" variant="outline">
              Lihat Detail Harga
            </CtaLink>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Cara Kerja"
            title="Cara Booking"
            description="Proses mudah, semuanya cukup lewat WhatsApp."
          />
          <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map((step, i) => (
              <li key={step} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <span className="text-3xl font-black text-accent">0{i + 1}</span>
                <p className="mt-3 text-sm font-semibold text-primary">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Pertanyaan yang Sering Diajukan"
            description="Temukan jawaban atas pertanyaan umum seputar rental mobil."
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </Container>
      </section>

      {/* Location */}
      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Lokasi"
            title="Lokasi Kami"
            description="Temukan kami dan mulai perjalanan Anda."
          />
          <div className="mx-auto mt-10 max-w-3xl">
            <div className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <MapPin className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-lg font-bold text-primary">{siteConfig.brand.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {siteConfig.location.address || "[BUSINESS_ADDRESS]"}, {siteConfig.location.city}
                </p>
                {siteConfig.location.googleMapsUrl ? (
                  <a
                    href={siteConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    <MapPin className="h-4 w-4" aria-hidden /> Petunjuk Arah
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="bg-primary py-16 lg:py-20">
        <Container className="text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
            Siap Memulai Perjalanan Anda?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-400">
            Hubungi kami sekarang untuk cek ketersediaan dan penawaran terbaik.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppLink href={waUrl}>Booking via WhatsApp</WhatsAppLink>
            <Link
              href="/armada"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Lihat Armada <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}