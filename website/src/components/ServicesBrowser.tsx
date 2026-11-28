"use client";

import { useState } from "react";
import { ServiceTile } from "@/components/ServiceCard";
import { cn } from "@/lib/format";
import { categories, services, type CategorySlug } from "@/lib/services";

type Filter = "all" | CategorySlug;

/** Every service, tagged with its category, with category filter tabs. */
export function ServicesBrowser() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = filter === "all" ? services : services.filter((service) => service.category === filter);
  const tabs: Array<{ value: Filter; label: string; count: number }> = [
    { value: "all", label: "All services", count: services.length },
    ...categories.map((category) => ({
      value: category.slug,
      label: category.title,
      count: services.filter((service) => service.category === category.slug).length,
    })),
  ];

  return (
    <div>
      <div role="group" aria-label="Filter services by category" className="flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            aria-pressed={filter === tab.value}
            onClick={() => setFilter(tab.value)}
            className={cn(
              "rounded-full border px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider transition",
              filter === tab.value
                ? "border-brand-black bg-brand-black text-brand-gold"
                : "border-neutral-300 bg-white text-brand-black hover:border-brand-black",
            )}
          >
            {tab.label} <span className="ml-1 opacity-60">{tab.count}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} services
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((service) => (
          <li key={service.slug}>
            <ServiceTile service={service} />
          </li>
        ))}
      </ul>
    </div>
  );
}
