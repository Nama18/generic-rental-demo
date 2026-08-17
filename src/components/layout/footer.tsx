import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle, AtSign } from "lucide-react";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl, defaultInquiryMessage } from "@/lib/whatsapp";

const quickLinks = [
  { href: "/armada", label: "Armada" },
  { href: "/layanan", label: "Layanan" },
  { href: "/harga", label: "Harga" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
];

const serviceLinks = [
  "Rental Lepas Kunci",
  "Rental Dengan Driver",
  "Rental Harian",
  "Rental Mingguan",
  "Rental Bulanan",
  "City Tour",
];

export function Footer() {
  const { brand, contact, location, social } = siteConfig;

  return (
    <footer className="bg-primary text-neutral-300">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-sm font-black text-accent">
                R
              </span>
              <span className="text-lg font-bold text-white">{brand.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400">{brand.description}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-neutral-400 transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Layanan</h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s} className="text-sm text-neutral-400">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <span>
                  {location.address || "Alamat: [BUSINESS_ADDRESS]"}
                  {location.address ? "" : <br />}
                  {location.city}
                </span>
              </li>
              {contact.phone ? (
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <a href={`tel:${contact.phone}`} className="hover:text-accent">
                    {contact.phone}
                  </a>
                </li>
              ) : null}
              {contact.email ? (
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <a href={`mailto:${contact.email}`} className="hover:text-accent">
                    {contact.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a
                  href={createWhatsAppUrl(contact.whatsapp, defaultInquiryMessage(brand.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  {contact.whatsapp}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              {social.instagram ? (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-neutral-400 transition-colors hover:text-accent"
                >
                  <AtSign className="h-5 w-5" />
                </a>
              ) : null}
              {social.facebook ? (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-neutral-400 transition-colors hover:text-accent"
                >
                  <AtSign className="h-5 w-5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {brand.name}. Seluruh hak cipta.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-accent">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-accent">
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}