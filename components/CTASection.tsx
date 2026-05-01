import Link from "next/link";

interface CTASectionProps {
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export default function CTASection({ heading, description, buttonLabel, buttonHref }: CTASectionProps) {
  return (
    <section className="py-5 md:py-8">
      <div className="premium-surface-dark relative mx-auto w-[min(1180px,92%)] overflow-hidden rounded-3xl border border-charcoal/10 bg-charcoal px-7 py-10 md:px-10 md:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_84%_18%,rgba(198,169,107,0.3),transparent_44%)]" />
        <div className="grid items-center gap-6 md:grid-cols-[1.4fr_auto]">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Strategic Next Step</p>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-white md:text-4xl">{heading}</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">{description}</p>
          </div>
          <div>
            <Link
              className="premium-gold-glow inline-flex rounded-xl border border-gold/80 bg-gold px-6 py-3 text-sm font-semibold text-charcoal transition duration-200 hover:shadow-[0_0_0_4px_rgba(198,169,107,0.18)]"
              href={buttonHref}
            >
              {buttonLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
