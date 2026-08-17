export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  images: string[];
  seats?: number;
  transmission?: "AT" | "MT";
  fuel?: string;
  year?: number;
  priceDaily?: number;
  priceWeekly?: number;
  priceMonthly?: number;
  services: string[];
  description?: string;
};

export type Category = "City Car" | "MPV" | "SUV" | "Premium";

export const categories: Category[] = ["City Car", "MPV", "SUV", "Premium"];

// demo data: ganti dengan armada dan foto asli klien
export const vehicles: Vehicle[] = [
  {
    id: "1",
    slug: "toyota-avanza",
    name: "Toyota Avanza",
    category: "MPV",
    images: [],
    seats: 7,
    transmission: "AT",
    fuel: "Bensin",
    year: 2020,
    priceDaily: 350000,
    priceWeekly: 2000000,
    priceMonthly: 5500000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description:
      "MPV andalan untuk keluarga dan perjalanan jauh. Kabin luas, nyaman, dan irit bahan bakar. Cocok untuk kebutuhan harian maupun liburan.",
  },
  {
    id: "2",
    slug: "toyota-calya",
    name: "Toyota Calya",
    category: "MPV",
    images: [],
    seats: 7,
    transmission: "MT",
    fuel: "Bensin",
    year: 2021,
    priceDaily: 300000,
    priceWeekly: 1700000,
    priceMonthly: 4500000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description:
      "LCGC 7 seater dengan harga ekonomis. Pilihan tepat untuk rental harian dengan budget terbaik.",
  },
  {
    id: "3",
    slug: "daihatsu-xenia",
    name: "Daihatsu Xenia",
    category: "MPV",
    images: [],
    seats: 7,
    transmission: "AT",
    fuel: "Bensin",
    year: 2020,
    priceDaily: 320000,
    priceWeekly: 1800000,
    priceMonthly: 4800000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "MPV 7 seater yang gesit dan irit untuk kebutuhan di kota maupun luar kota.",
  },
  {
    id: "4",
    slug: "honda-brio",
    name: "Honda Brio",
    category: "City Car",
    images: [],
    seats: 5,
    transmission: "AT",
    fuel: "Bensin",
    year: 2021,
    priceDaily: 300000,
    priceWeekly: 1700000,
    priceMonthly: 4500000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "City car kompak yang lincah di perkotaan, hemat bahan bakar, dan mudah parkir.",
  },
  {
    id: "5",
    slug: "daihatsu-ayla",
    name: "Daihatsu Ayla",
    category: "City Car",
    images: [],
    seats: 5,
    transmission: "MT",
    fuel: "Bensin",
    year: 2021,
    priceDaily: 280000,
    priceWeekly: 1600000,
    priceMonthly: 4200000,
    services: ["Lepas Kunci"],
    description: "City car irit dengan harga sewa paling ekonomis. Ideal untuk mobilitas sehari-hari.",
  },
  {
    id: "6",
    slug: "honda-jazz",
    name: "Honda Jazz",
    category: "City Car",
    images: [],
    seats: 5,
    transmission: "AT",
    fuel: "Bensin",
    year: 2019,
    priceDaily: 380000,
    priceWeekly: 2100000,
    priceMonthly: 5800000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "Hatchback legendaris dengan ruang kabin fleksibel dan handling menyenangkan.",
  },
  {
    id: "7",
    slug: "toyota-rush",
    name: "Toyota Rush",
    category: "SUV",
    images: [],
    seats: 7,
    transmission: "AT",
    fuel: "Bensin",
    year: 2020,
    priceDaily: 500000,
    priceWeekly: 2800000,
    priceMonthly: 8000000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "SUV 7 seater tangguh untuk kondisi jalan beragam, dari kota hingga medan menantang.",
  },
  {
    id: "8",
    slug: "toyota-fortuner",
    name: "Toyota Fortuner",
    category: "SUV",
    images: [],
    seats: 7,
    transmission: "AT",
    fuel: "Diesel",
    year: 2021,
    priceDaily: 1100000,
    priceWeekly: 6000000,
    priceMonthly: 18000000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "SUV premium bertenaga dengan kenyamanan setara kelas atas. Untuk perjalanan dan kebutuhan corporate.",
  },
  {
    id: "9",
    slug: "toyota-hiace",
    name: "Toyota Hiace",
    category: "Premium",
    images: [],
    seats: 14,
    transmission: "MT",
    fuel: "Diesel",
    year: 2019,
    priceDaily: 1400000,
    priceWeekly: 8000000,
    priceMonthly: 24000000,
    services: ["With Driver"],
    description: "Vanek 14 penumpang untuk kebutuhan rombongan, wisata, dan acara corporate.",
  },
  {
    id: "10",
    slug: "toyota-innova",
    name: "Toyota Innova Reborn",
    category: "MPV",
    images: [],
    seats: 7,
    transmission: "AT",
    fuel: "Diesel",
    year: 2020,
    priceDaily: 650000,
    priceWeekly: 3600000,
    priceMonthly: 10000000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "MPV premium diesel yang nyaman untuk perjalanan jauh dan kebutuhan corporate.",
  },
  {
    id: "11",
    slug: "toyota-camry",
    name: "Toyota Camry",
    category: "Premium",
    images: [],
    seats: 5,
    transmission: "AT",
    fuel: "Bensin",
    year: 2020,
    priceDaily: 1200000,
    priceWeekly: 7000000,
    priceMonthly: 20000000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "Sedan eksekutif dengan kenyamanan kelas premium. Cocok untuk kebutuhan VVIP dan corporate.",
  },
  {
    id: "12",
    slug: "honda-crv",
    name: "Honda CR-V",
    category: "SUV",
    images: [],
    seats: 5,
    transmission: "AT",
    fuel: "Bensin",
    year: 2021,
    priceDaily: 750000,
    priceWeekly: 4200000,
    priceMonthly: 12000000,
    services: ["Lepas Kunci", "Dengan Driver"],
    description: "SUV modern yang nyaman dan irit untuk keluarga maupun bisnis.",
  },
];

export function getVehicle(slug: string) {
  return vehicles.find((v) => v.slug === slug);
}

export function formatIDR(value: number) {
  return "Rp " + value.toLocaleString("id-ID");
}