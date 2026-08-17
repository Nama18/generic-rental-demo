import type { Metadata } from "next";
import Link from "next/link";
import { pricing, priceDisclaimer } from "@/data/pricing";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Container, SectionHeading } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Harga",
  description: `Referensi harga sewa mobil ${siteConfig.location.city}: tarif harian, mingguan, dan bulanan untuk setiap armada.`,
};

export default function HargaPage() {
  return (
    <div className="bg-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeading
          eyebrow="Harga"
          title="Referensi Harga Sewa"
          description="Tarif di bawah ini adalah referensi. Harga final dikonfirmasi oleh tim kami."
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
                      href={`/armada/${row.slug}`}
                      className="font-semibold text-accent hover:underline"
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-xs text-muted">{priceDisclaimer}</p>

        <div className="mt-10 rounded-2xl bg-primary p-8 text-center">
          <h2 className="text-xl font-bold text-white">Butuh penawaran khusus?</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Untuk sewa jangka panjang atau kebutuhan corporate, hubungi kami.
          </p>
          <a
            href={createWhatsAppUrl(
              siteConfig.contact.whatsapp,
              `Halo ${siteConfig.brand.name}, saya ingin menanyakan penawaran harga sewa.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1fb958]"
          >
            Tanya Harga via WhatsApp
          </a>
        </div>
      </Container>
    </div>
  );
}