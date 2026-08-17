export function createWhatsAppUrl(phone: string, message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function defaultInquiryMessage(brand: string) {
  return [
    `Halo ${brand},`,
    "",
    "Saya ingin menanyakan rental mobil.",
    "",
    "Mobil: [JENIS MOBIL]",
    "Tanggal: [TANGGAL]",
    "Durasi: [DURASI]",
    "Layanan: [LEPAS KUNCI / DENGAN DRIVER]",
    "Jumlah penumpang: [JUMLAH]",
    "",
    "Mohon informasi ketersediaan dan harga.",
  ].join("\n");
}