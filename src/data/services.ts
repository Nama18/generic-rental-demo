export type Service = {
  slug: string;
  title: string;
  description: string;
};

// demo data: sesuaikan dengan layanan yang benar-benar ditawarkan
export const services: Service[] = [
  {
    slug: "lepas-kunci",
    title: "Lepas Kunci",
    description:
      "Sewa mobil tanpa driver. Anda bebas berkendara sendiri, hanya perlu syarat dan deposit sesuai ketentuan.",
  },
  {
    slug: "dengan-driver",
    title: "Dengan Driver",
    description:
      "Sewa mobil lengkap dengan driver berpengalaman yang paham rute di dalam dan luar kota.",
  },
  {
    slug: "harian",
    title: "Rental Harian",
    description: "Sewa harian dengan durasi 24 jam, fleksibel untuk kebutuhan perjalanan singkat.",
  },
  {
    slug: "mingguan",
    title: "Rental Mingguan",
    description: "Sewa mingguan dengan harga lebih hemat untuk perjalanan menengah.",
  },
  {
    slug: "bulanan",
    title: "Rental Bulanan",
    description: "Sewa bulanan untuk kebutuhan jangka panjang, tersedia tarif khusus.",
  },
  {
    slug: "city-tour",
    title: "City Tour",
    description: "Paket wisata keliling kota dengan driver dan rute yang bisa disesuaikan.",
  },
  {
    slug: "airport-transfer",
    title: "Airport Transfer",
    description: "Penjemputan dan antar jemput bandara dengan armada yang tepat waktu.",
  },
  {
    slug: "corporate",
    title: "Corporate Rental",
    description: "Solusi transportasi untuk perusahaan, kantor, dan kebutuhan acara.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}