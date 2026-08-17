"use client";

import { useState } from "react";
import { categories, vehicles, type Category } from "@/data/vehicles";
import { VehicleCard } from "@/components/fleet/vehicle-card";

const all = "Semua" as const;
const filterOptions: (typeof all | Category)[] = [all, ...categories];

export function FleetGrid() {
  const [filter, setFilter] = useState<(typeof all | Category)[]>([]);
  const active = filter.length === 0 ? all : filter[0];

  const visible =
    active === all ? vehicles : vehicles.filter((v) => v.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter armada">
        {filterOptions.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter([option])}
            className={`inline-flex h-10 items-center rounded-full px-5 text-sm font-semibold transition-colors ${
              active === option
                ? "bg-primary text-white"
                : "border border-neutral-300 bg-white text-muted hover:border-primary hover:text-primary"
            }`}
            aria-pressed={active === option}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((v) => (
          <VehicleCard key={v.slug} vehicle={v} />
        ))}
      </div>
    </div>
  );
}