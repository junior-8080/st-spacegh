import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { IconTile } from "@/components/ui";
import { getCategory, servicesIn, type ServiceCategory, type ServiceItem } from "@/lib/services";
import { cn } from "@/lib/format";

/** Card for a service category (Soft / Hard Facility Management) listing the services under it. */
export function CategoryCard({ category, index }: { category: ServiceCategory; index: number }) {
  const Icon = category.icon;
  const items = servicesIn(category.slug);
  return (
    <Link
      href={`/services/${category.slug}`}
      className="group relative flex h-full flex-col overflow-hidden border border-neutral-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-gold hover:shadow-xl sm:p-8"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold-gradient transition duration-500 group-hover:scale-x-100" />
      <span aria-hidden className="absolute right-6 top-5 font-heading text-5xl font-black text-neutral-100 transition group-hover:text-brand-gold/15">
        {String(index + 1).padStart(2, "0")}
      </span>
      <IconTile className="group-hover:shadow-[0_0_0_6px_rgb(242_183_5/0.15)]">
        <Icon className="size-7" strokeWidth={1.75} aria-hidden />
      </IconTile>
      <h3 className="mt-6 font-heading text-lg font-extrabold uppercase leading-snug text-brand-black">{category.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-neutral-600">{category.short}</p>
      <ul className="mt-6 flex-1 space-y-2.5 border-t border-neutral-100 pt-6">
        {items.map((item) => (
          <li key={item.slug} className="flex items-start gap-2.5 text-sm font-medium text-brand-black">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold-gradient">
              <Check className="size-3 text-brand-black" strokeWidth={3} aria-hidden />
            </span>
            {item.name}
          </li>
        ))}
      </ul>
      <span className="mt-7 inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-wider text-brand-black">
        Explore {category.title}
        <ArrowRight className="size-4 text-brand-gold-dark transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

/** Small card for one service, tagged with its category. */
export function ServiceTile({ service, showTag = true }: { service: ServiceItem; showTag?: boolean }) {
  const Icon = service.icon;
  const soft = service.category === "soft-facility-management";
  return (
    <article id={service.slug} className="flex h-full scroll-mt-28 flex-col border border-neutral-200 bg-white p-6 transition duration-300 hover:border-brand-gold hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-brand-gold/60 bg-brand-black text-brand-gold">
          <Icon className="size-5" strokeWidth={1.75} aria-hidden />
        </span>
        {showTag && (
          <Link
            href={`/services/${service.category}`}
            className={cn(
              "rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition",
              soft
                ? "bg-brand-gold/15 text-brand-gold-ink hover:bg-brand-gold/25"
                : "bg-brand-black text-brand-gold hover:bg-brand-graphite",
            )}
          >
            {getCategory(service.category)?.title}
          </Link>
        )}
      </div>
      <h3 className="mt-5 font-heading text-base font-extrabold leading-snug text-brand-black">{service.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">{service.description}</p>
    </article>
  );
}
