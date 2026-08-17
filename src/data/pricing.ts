import { vehicles, formatIDR } from "@/data/vehicles";

export const pricing = vehicles.map((v) => ({
  slug: v.slug,
  name: v.name,
  daily: v.priceDaily ? formatIDR(v.priceDaily) : null,
  weekly: v.priceWeekly ? formatIDR(v.priceWeekly) : null,
  monthly: v.priceMonthly ? formatIDR(v.priceMonthly) : null,
}));

export const priceDisclaimer =
  "Harga dan ketersediaan kendaraan dapat berubah. Silakan hubungi kami untuk mendapatkan harga terbaru.";