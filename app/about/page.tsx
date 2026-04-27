import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { brandCopy, brandMedia } from "@/lib/brandContent";

export const metadata = {
  title: "About Us",
  description: "Founder-led construction, interior and real estate company focused on premium execution quality."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Authority + Trust"
        title="A Premium Development Brand Built on Process and Integrity"
        description={brandCopy.authorityLine}
        image={brandMedia.aboutHero}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Founder Story</p>
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-charcoal">Why We Started</h2>
              <p className="text-sm leading-relaxed text-charcoal/75 md:text-base">
                {brandCopy.visionLine}
              </p>
            </article>
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-black/10 bg-charcoal p-7 shadow-luxe">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Vision</p>
              <h2 className="mb-3 text-3xl font-bold tracking-tight text-white">Build Spaces That Age Like Assets</h2>
              <p className="text-sm leading-relaxed text-white/80 md:text-base">
                {brandCopy.warrantyLine}
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige/35 py-16 md:py-24">
        <div className="mx-auto w-[min(1180px,92%)]">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Why Choose Us</p>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-charcoal md:text-4xl">
              The Confidence Layer Behind Every Premium Outcome
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-2xl border border-black/10 bg-white p-6 shadow-luxe">
                <h3 className="mb-2 text-xl font-semibold text-charcoal">Single-Window Execution</h3>
                <p className="text-sm text-charcoal/75">Construction, interiors, and property strategy coordinated under one team.</p>
              </article>
              <article className="rounded-2xl border border-black/10 bg-white p-6 shadow-luxe">
                <h3 className="mb-2 text-xl font-semibold text-charcoal">Transparent Control</h3>
                <p className="text-sm text-charcoal/75">Milestone planning and scope clarity to reduce risk and uncertainty.</p>
              </article>
              <article className="rounded-2xl border border-black/10 bg-white p-6 shadow-luxe">
                <h3 className="mb-2 text-xl font-semibold text-charcoal">Local Intelligence, Global Standards</h3>
                <p className="text-sm text-charcoal/75">Kalaburagi market insight with disciplined premium execution quality.</p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
