import type { MetadataRoute } from "next";
import { vehicles } from "@/data/vehicles";

const base = "https://rentalmobildemo.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/armada",
    "/layanan",
    "/harga",
    "/tentang",
    "/faq",
    "/kontak",
    "/privacy",
    "/terms",
  ];
  return [
    ...staticPages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const })),
    ...vehicles.map((v) => ({
      url: `${base}/armada/${v.slug}`,
      changeFrequency: "monthly" as const,
    })),
  ];
}