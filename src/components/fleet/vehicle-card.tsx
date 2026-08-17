import Link from "next/link";
import { Users, Cog, Fuel, ArrowRight } from "lucide-react";
import { Vehicle, formatIDR } from "@/data/vehicles";
import { VehicleVisual } from "@/components/fleet/vehicle-visual";
import { siteConfig } from "@/config/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const waUrl = createWhatsAppUrl(
    siteConfig.contact.whatsapp,
    `Halo ${siteConfig.brand.name}, saya ingin menanyakan ketersediaan dan harga ${vehicle.name} (${vehicle.category}).`
  );

  return (
    <article className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
      <Link href={`/armada/${vehicle.slug}`} aria-label={vehicle.name}>
        <VehicleVisual vehicle={vehicle} />
      </Link>
      <div className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-primary">
            <Link href={`/armada/${vehicle.slug}`} className="hover:text-neutral-600">
              {vehicle.name}
            </Link>
          </h3>
          <span className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-muted">
            {vehicle.category}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted">
          {vehicle.seats ? (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4" aria-hidden /> {vehicle.seats} Seats
            </span>
          ) : null}
          {vehicle.transmission ? (
            <span className="inline-flex items-center gap-1.5">
              <Cog className="h-4 w-4" aria-hidden /> {vehicle.transmission}
            </span>
          ) : null}
          {vehicle.fuel ? (
            <span className="inline-flex items-center gap-1.5">
              <Fuel className="h-4 w-4" aria-hidden /> {vehicle.fuel}
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            {vehicle.priceDaily ? (
              <>
                <p className="text-xs text-muted">Mulai dari</p>
                <p className="text-lg font-bold text-primary">
                  {formatIDR(vehicle.priceDaily)}
                  <span className="text-sm font-medium text-muted"> / hari</span>
                </p>
              </>
            ) : (
              <p className="text-sm font-medium text-muted">Hubungi kami untuk harga</p>
            )}
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/armada/${vehicle.slug}`}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full border border-neutral-300 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-surface"
          >
            Detail <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#25D366] text-sm font-semibold text-white transition-colors hover:bg-[#1fb958]"
          >
            Booking
          </a>
        </div>
      </div>
    </article>
  );
}