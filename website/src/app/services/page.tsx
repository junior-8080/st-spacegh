import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { PhotoFrame } from "@/components/PhotoFrame";
import { Reveal } from "@/components/Reveal";
import { ServicesBrowser } from "@/components/ServicesBrowser";
import { Container, Gold, IconTile, SectionHeading, buttonClass } from "@/components/ui";
import { cn } from "@/lib/format";
import { categories, services, servicesIn } from "@/lib/services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Soft Facility Management (cleaning, security, waste, landscaping, pest control, reception) and Hard Facility Management (electrical, plumbing, HVAC, fire, power backup, CCTV) in Accra and Kumasi.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        ribbon="Our services"
        title={
          <>
            One partner. All solutions. <Gold>Exceptional results.</Gold>
          </>
        }
        description={`${services.length} services in two categories, Soft Facility Management and Hard Facility Management, delivered by one accountable team.`}
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "Services" }]}
      />

      <section className="bg-white py-20 sm:py-28" aria-label="Service categories">
        <Container className="space-y-24 sm:space-y-32">
          {categories.map((category, index) => (
            <article key={category.slug} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={cn(index % 2 === 1 && "lg:order-2")}>
                <PhotoFrame
                  src={category.image}
                  position={category.imagePosition}
                  icon={category.icon}
                  alt={category.imageLabel}
                  className="aspect-[4/3] w-full"
                />
              </Reveal>
              <Reveal delay={120}>
                <div className="flex items-center gap-4">
                  <IconTile>
                    <category.icon className="size-7" strokeWidth={1.75} aria-hidden />
                  </IconTile>
                  <span className="font-heading text-5xl font-black text-neutral-200">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="mt-6 font-heading text-3xl font-extrabold uppercase leading-tight text-brand-black">{category.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-neutral-600">{category.long[0]}</p>
                <h3 className="mt-8 font-heading text-xs font-bold uppercase tracking-[0.2em] text-brand-gold-ink">Services</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {servicesIn(category.slug).map((item) => (
                    <li key={item.slug} className="flex items-start gap-2.5 text-sm font-medium text-brand-black">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-gold-gradient">
                        <Check className="size-3 text-brand-black" strokeWidth={3} aria-hidden />
                      </span>
                      {item.name}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${category.slug}`} className={cn(buttonClass("dark", "lg"), "mt-8")}>
                  Explore {category.title} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Reveal>
            </article>
          ))}
        </Container>
      </section>

      <section id="all-services" className="scroll-mt-24 bg-brand-offwhite py-20 sm:py-28">
        <Container>
          <SectionHeading
            ribbon="All services"
            title="Everything we do"
            description="Every service we offer, tagged with its category. Filter by category to narrow the list."
          />
          <div className="mt-12">
            <ServicesBrowser />
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
