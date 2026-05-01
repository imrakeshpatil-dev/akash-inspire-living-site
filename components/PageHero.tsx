import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
}

export default function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="premium-hero-stage relative overflow-hidden bg-charcoal py-24 md:py-28">
      <div className="absolute inset-0">
        <Image src={image} alt={title} fill sizes="100vw" className="hero-zoom object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/72 to-charcoal/45" />

      <div className="relative z-10 mx-auto w-[min(1180px,92%)]">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-bold tracking-[-0.02em] text-white md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">{description}</p>
      </div>
    </section>
  );
}
