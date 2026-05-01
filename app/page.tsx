import Link from "next/link";
import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import PropertySearch from "@/components/PropertySearch";
import SchemaScript from "@/components/SchemaScript";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import Reveal from "@/components/Reveal";
import { getProjects, getProperties } from "@/lib/repositories";
import { brandContact, brandCopy, brandMedia, transformedSpaces } from "@/lib/brandContent";

const trustStats = brandCopy.trustStats;

const testimonials = [
  {
    name: "Home Interior Client",
    quote: "Working with AKASH INSPIRE LIVING felt effortless. The modular execution quality and detailing were premium."
  },
  {
    name: "Property Development Client",
    quote:
      "From construction planning to interior finishes, communication stayed transparent and every milestone was on track."
  },
  {
    name: "Villa Owner, Kalaburagi",
    quote: "The team delivered a high-quality outcome that clearly lifted both comfort and property value."
  }
];

const services = [
  {
    title: "Construction",
    description: "Construction and property development for residential and commercial projects with disciplined execution.",
    href: "/services/construction",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path d="M3 21h18M6 21V7l6-4 6 4v14M10 21v-6h4v6" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    )
  },
  {
    title: "Interiors",
    description: "Modular interiors with a 15-year warranty across kitchens, wardrobes, living rooms, and more.",
    href: "/services/interiors",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path
          d="M4 13h16M6 13V9a2 2 0 0 1 2-2h2v6m6 0V8a1 1 0 0 0-1-1h-2v6M4 13v5m16-5v5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    )
  },
  {
    title: "Real Estate",
    description: "Premium plot, villa, and resale opportunities with location-led advisory in Kalaburagi.",
    href: "/services/real-estate",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
        <path d="M4 20h16M7 20v-8l5-3 5 3v8M10 20v-4h4v4M8 8l4-3 4 3" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    )
  }
];

export default async function HomePage() {
  const [projects, properties] = await Promise.all([getProjects(), getProperties()]);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Akash Inspire Living",
    areaServed: "Kalaburagi",
    telephone: process.env.NEXT_PUBLIC_PHONE || brandContact.phone,
    description:
      "Premium construction, interiors, and real estate services in Kalaburagi for residential and commercial clients.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  };

  return (
    <>
      <SchemaScript data={organizationSchema} />

      <section className="premium-hero-stage relative flex min-h-[92vh] items-end overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <Image
            src={brandMedia.hero}
            alt="Luxury architecture"
            fill
            priority
            sizes="100vw"
            className="hero-zoom object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/65 to-charcoal/35" />

        <div className="relative z-10 mx-auto w-[min(1180px,92%)] py-20 md:py-28">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">Luxury Construction | Interiors | Real Estate</p>
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white md:text-6xl">
            {brandCopy.tagline}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
            {brandCopy.authorityLine}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="premium-gold-glow inline-flex rounded-xl bg-gold px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-charcoal transition duration-200 hover:shadow-[0_0_0_4px_rgba(198,169,107,0.18)]"
            >
              Book a Site Visit
            </Link>
            <a
              href={`tel:${process.env.NEXT_PUBLIC_PHONE || brandContact.phone}`}
              className="inline-flex rounded-xl border border-white/70 bg-white/[0.05] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition duration-200 hover:border-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.32),0_14px_34px_rgba(0,0,0,0.28)]"
            >
              Call Now
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {trustStats.map((item) => (
              <div key={item.label} className="premium-trust rounded-xl px-4 py-3">
                <p className="text-lg font-semibold text-white">{item.value}</p>
                <p className="text-xs uppercase tracking-[0.13em] text-white/80">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto w-[min(1180px,92%)]">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Premium Service Lines</p>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
              Built for Clients Who Expect Precision, Not Promises
            </h2>
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-charcoal/75 md:text-base">
              {brandCopy.visionLine}
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto w-[min(1180px,92%)]">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Project Showcase</p>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-white md:text-4xl">Executed Like a Global Architecture Brand</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  category={project.category}
                  image={project.image}
                  location={project.location}
                />
              ))}
            </div>
            <Link
              href="/portfolio"
              className="mt-7 inline-flex rounded-lg border border-gold/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition duration-200 hover:border-gold"
            >
              View Full Portfolio
            </Link>
          </Reveal>
        </div>
      </section>

      <PropertySearch properties={properties} />

      <section className="bg-beige/35 py-16 md:py-24">
        <div className="mx-auto w-[min(1180px,92%)]">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Client Confidence</p>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-charcoal md:text-4xl">Trusted by High-Intent Clients</h2>
            <p className="mb-6 max-w-3xl text-sm leading-relaxed text-charcoal/75 md:text-base">
              {brandCopy.warrantyLine}
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} name={testimonial.name} quote={testimonial.quote} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <CTASection
          heading="Secure Your Consultation Slot with Our Senior Team"
          description="Get strategic recommendations on construction cost, interior direction, and property positioning before your next decision."
          buttonLabel="Book Site Visit"
          buttonHref="/contact"
        />
      </Reveal>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 lg:grid-cols-2">
          <Reveal>
            <LeadForm type="quote" title="Tell Us What You Want to Build" />
          </Reveal>
          <Reveal>
            <article className="premium-surface rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
              <h3 className="mb-4 text-2xl font-semibold tracking-tight text-charcoal">Why Premium Clients Work With Us</h3>
              <ul className="space-y-3 text-sm leading-relaxed text-charcoal/75">
                <li>Single-window strategy for construction, interiors, and investment decisions</li>
                <li>Execution discipline with milestone-based transparency</li>
                <li>Design-led delivery with market-aware property intelligence</li>
                <li>Calm, professional process built for high-value outcomes</li>
                <li>Spaces transformed: {transformedSpaces.join(", ")}</li>
              </ul>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
