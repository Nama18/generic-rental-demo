"use client";

import { useState } from "react";
import { CalendarDays, Clock, Car, UserRound, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const durations = ["1 Hari", "2-3 Hari", "1 Minggu", "1 Bulan"];
const serviceOptions = ["Lepas Kunci", "Dengan Driver"];

export function QuickBooking() {
  const [date, setDate] = useState("");
  const [duration, setDuration] = useState(durations[0]);
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState(serviceOptions[0]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = [
      `Halo ${siteConfig.brand.name},`,
      "",
      "Saya ingin menanyakan rental mobil.",
      "",
      "Mobil: " + (vehicle || "[JENIS MOBIL]"),
      "Tanggal: " + (date || "[TANGGAL]"),
      "Durasi: " + duration,
      "Layanan: " + service,
      "Jumlah penumpang: [JUMLAH]",
      "",
      "Mohon informasi ketersediaan dan harga.",
    ].join("\n");
    window.open(createWhatsAppUrl(siteConfig.contact.whatsapp, message), "_blank", "noopener");
  }

  const field =
    "h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm text-primary outline-none transition-colors focus:border-primary";
  const icon = "pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted";
  const label = "mb-1.5 block text-sm font-medium text-primary";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl sm:p-8"
    >
      <h2 className="text-xl font-bold text-primary">Cek Ketersediaan</h2>
      <p className="mt-1 text-sm text-muted">
        Isi detail kebutuhan, kami akan membalas lewat WhatsApp.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="qb-date" className={label}>
            Tanggal
          </label>
          <div className="relative">
            <CalendarDays className={icon} aria-hidden />
            <input
              id="qb-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={field + " pl-11"}
            />
          </div>
        </div>
        <div>
          <label htmlFor="qb-duration" className={label}>
            Durasi
          </label>
          <div className="relative">
            <Clock className={icon} aria-hidden />
            <select
              id="qb-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className={field + " appearance-none pl-11"}
            >
              {durations.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="qb-vehicle" className={label}>
            Jenis Mobil
          </label>
          <div className="relative">
            <Car className={icon} aria-hidden />
            <select
              id="qb-vehicle"
              value={vehicle}
              onChange={(e) => setVehicle(e.target.value)}
              className={field + " appearance-none pl-11"}
            >
              <option value="">Pilih mobil / belum tahu</option>
              {vehicles.map((v) => (
                <option key={v.slug} value={v.name}>
                  {v.name} - {v.category}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="qb-service" className={label}>
            Layanan
          </label>
          <div className="relative">
            <UserRound className={icon} aria-hidden />
            <select
              id="qb-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={field + " appearance-none pl-11"}
            >
              {serviceOptions.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white transition-colors hover:bg-[#1fb958]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
        Cek Ketersediaan via WhatsApp
      </button>
    </form>
  );
}