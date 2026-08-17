import { Car } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/data/vehicles";

// demo: tidak ada foto asli klien, tampilkan placeholder bertingkat
export function VehicleVisual({
  vehicle,
  className,
}: {
  vehicle: Vehicle;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-neutral-800 via-neutral-700 to-neutral-900",
        className
      )}
    >
      <div className="flex flex-col items-center gap-2 text-center px-4">
        <Car className="h-12 w-12 text-accent" aria-hidden />
        <span className="text-sm font-semibold text-white">{vehicle.name}</span>
        <span className="text-xs text-neutral-400">[VEHICLE_IMAGE]</span>
      </div>
    </div>
  );
}