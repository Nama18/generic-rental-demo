import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Kebijakan Privasi" };

export default function PrivacyPage() {
  return (
    <div className="bg-surface">
      <Container className="py-14 max-w-3xl lg:py-20">
        <h1 className="text-3xl font-black tracking-tight text-primary">Kebijakan Privasi</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Halaman ini menjelaskan bagaimana data yang Anda berikan saat menghubungi kami
            digunakan.
          </p>
          <p>
            Informasi yang Anda kirimkan melalui WhatsApp atau formulir hanya digunakan untuk
            memproses pertanyaan, ketersediaan, dan pemesanan rental mobil sesuai kebutuhan Anda.
          </p>
          <p>
            [Contoh draft — kebijakan resmi harus disediakan/disetujui oleh pemilik bisnis.]
          </p>
        </div>
      </Container>
    </div>
  );
}