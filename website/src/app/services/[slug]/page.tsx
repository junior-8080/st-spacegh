import { ArrowRight, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { PhotoFrame } from "@/components/PhotoFrame";
import { Reveal } from "@/components/Reveal";
import { ServiceTile } from "@/components/ServiceCard";
import { Container, Gold, Ribbon, SectionHeading, buttonClass } from "@/components/ui";
import { categories, getCategory, servicesIn } from "@/lib/services";
import { links } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const category = getCategory((await params).slug);
  if (!category) return {};
  return {
    title: category.title,
    description: category.metaDescription,
    alternates: { canonical: `/services/${category.slug}` },
    openGraph: { title: `${category.title} | ST-SPACE`, description: category.metaDescription },
  };
}

export default async function CategoryPage({ params }: PageProps<"/services/[slug]">) {
  const category = getCategory((await params).slug);
  if (!category) notFound();

  const items = servicesIn(category.slug);
  const words = category.title.split(" ");
  const quoteHref = `/contact?service=${encodeURIComponent(category.title)}`;

  return (
    <>
      <PageHero
        ribbon="Service category"
        title={
          <>
            {words.slice(0, -1).join(" ")} <Gold>{words.at(-1)}</Gold>
          </>
        }
        description={category.intro}
        breadcrumbs={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { label: category.title }]}
      >
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href={quoteHref} className={buttonClass("gold", "lg")}>
            Request a Quote <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href={links.tel} className={buttonClass("outline", "lg")}>
            <Phone className="size-4" aria-hidden /> {links.phoneDisplay}
          </a>
        </div>
      </PageHero>

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Ribbon>Overview</Ribbon>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-neutral-700">
              {category.long.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <PhotoFrame
              src={category.image}
              position={category.imagePosition}
              icon={category.icon}
              alt={category.imageLabel}
              className="aspect-[4/3] w-full"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-brand-offwhite py-20 sm:py-28" aria-labelledby="category-services">
        <Container>
          <SectionHeading
            ribbon={`${items.length} services`}
            title={<span id="category-services">Services under {category.title}</span>}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal as="li" key={item.slug} delay={(index % 3) * 80}>
                <ServiceTile service={item} showTag={false} />
              </Reveal>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link href={quoteHref} className={buttonClass("gold", "lg")}>
              Get a quote for {category.title} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
