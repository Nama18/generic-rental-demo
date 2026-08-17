import type { Metadata } from "next";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = { title: "Syarat & Ketentuan" };

export default function TermsPage() {
  return (
    <div className="bg-surface">
      <Container className="py-14 max-w-3xl lg:py-20">
        <h1 className="text-3xl font-black tracking-tight text-primary">Syarat &amp; Ketentuan</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Dengan menghubungi dan menggunakan layanan, Anda dianggap menyetujui syarat dan
            ketentuan berikut.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Ketersediaan armada dan harga dikonfirmasi langsung oleh tim kami.</li>
            <li>Syarat sewa berlaku sesuai ketentuan bisnis.</li>
            <li>
              [Contoh draft — syarat dan ketentuan resmi harus disediakan/disetujui oleh pemilik
              bisnis.]
            </li>
          </ul>
        </div>
      </Container>
    </div>
  );
}