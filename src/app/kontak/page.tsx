import type { Metadata } from "next";
import { MessageCircle, Phone, Mail, MapPin, Clock, AtSign } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";
import { Container, SectionHeading } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Kontak",
  description: `Hubungi ${siteConfig.brand.name}, layanan rental mobil di ${siteConfig.location.city}.`,
};

export default function KontakPage() {
  const { contact, location, brand, social } = siteConfig;
  const waUrl = createWhatsAppUrl(contact.whatsapp, defaultInquiryMessage(brand.name));

  const items = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: contact.whatsapp,
      href: waUrl,
      external: true,
    },
    contact.phone
      ? {
          icon: Phone,
          title: "Telepon",
          value: contact.phone,
          href: `tel:${contact.phone}`,
          external: false,
        }
      : null,
    contact.email
      ? {
          icon: Mail,
          title: "Email",
          value: contact.email,
          href: `mailto:${contact.email}`,
          external: false,
        }
      : null,
    {
      icon: MapPin,
      title: "Alamat",
      value: `${location.address || "[BUSINESS_ADDRESS]"}, ${location.city}`,
      href: location.googleMapsUrl || null,
      external: true,
    },
    {
      icon: Clock,
      title: "Jam Operasional",
      value: "Setap hari, 08.00 - 20.00 WIB",
      href: null,
      external: false,
    },
    social.instagram
      ? {
          icon: AtSign,
          title: "Instagram",
          value: `@${social.instagram.replace(/^@/, "")}`,
          href: social.instagram,
          external: true,
        }
      : null,
  ].filter(Boolean) as {
    icon: typeof MessageCircle;
    title: string;
    value: string;
    href: string | null;
    external: boolean;
  }[];

  return (
    <div className="bg-surface">
      <Container className="py-14 lg:py-20">
        <SectionHeading
          eyebrow="Kontak"
          title="Hubungi Kami"
          description="Siap membantu pertanyaan, cek ketersediaan, dan proses booking Anda."
        />

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((item) => (
            <div key={item.title + item.value} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <item.icon className="h-5 w-5" aria-hidden />
              </div>
              <h2 className="mt-4 text-sm font-semibold uppercase tracking-wider text-muted">
                {item.title}
              </h2>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="mt-1 block text-base font-bold text-primary hover:text-accent"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-1 text-base font-bold text-primary">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-primary p-8 text-center">
          <h2 className="text-xl font-bold text-white">Booking Sekarang</h2>
          <p className="mt-2 text-sm text-neutral-400">
            Kirim detail kebutuhan Anda, kami balas cepat di WhatsApp.
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1fb958]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden /> Booking via WhatsApp
          </a>
        </div>
      </Container>
    </div>
  );
}