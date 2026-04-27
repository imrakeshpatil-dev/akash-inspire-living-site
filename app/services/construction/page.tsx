import Link from "next/link";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { brandCopy, brandMedia } from "@/lib/brandContent";

const process = [
  "Requirement Discovery & Budget Alignment",
  "Architectural + Structural Planning",
  "Approvals, BOQ, and Timeline Freeze",
  "Execution with Weekly Progress Reports",
  "Quality Checks, Snag Fixes, and Handover"
];

export const metadata = {
  title: "Construction Services in Kalaburagi",
  description:
    "Residential and commercial construction services with quality control, predictable timelines, and cost transparency."
};

export default function ConstructionPage() {
  return (
    <>
      <PageHero
        eyebrow="Residential + Commercial"
        title="Construction & Property Development with Premium Delivery Discipline"
        description={brandCopy.visionLine}
        image={brandMedia.constructionHero}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-4 lg:grid-cols-2">
          <Reveal>
            <article className="rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-charcoal">What We Build</h2>
              <ul className="space-y-3 text-sm leading-relaxed text-charcoal/75 md:text-base">
                <li>Custom homes, villas, and premium residences</li>
                <li>Apartment blocks and mixed-use developments</li>
                <li>Commercial structures and business-ready developments</li>
                <li>Renovation, upgrades, and structural optimization</li>
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-black/10 bg-charcoal p-7 shadow-luxe">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-white">Execution Process</h2>
              <ol className="space-y-3 text-sm leading-relaxed text-white/80 md:text-base">
                {process.map((item, index) => (
                  <li key={item}>
                    <span className="mr-2 text-gold">{String(index + 1).padStart(2, "0")}.</span>
                    {item}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige/30 py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 lg:grid-cols-2">
          <Reveal>
            <LeadForm type="quote" service="construction" title="Get Construction Cost Estimation" />
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
              <h3 className="mb-3 text-2xl font-semibold tracking-tight text-charcoal">Why This Framework Works</h3>
              <p className="mb-4 text-sm leading-relaxed text-charcoal/75 md:text-base">
                Most project overruns happen due to unclear scope and delayed decisions. We reduce that risk using
                pre-defined checkpoints and transparent execution ownership.
              </p>
              <p className="text-sm font-medium text-forest">Typical consultation response time: under 2 hours (working days)</p>
              <Link
                href="/contact"
                className="mt-6 inline-flex rounded-lg bg-charcoal px-5 py-3 text-xs font-semibold uppercase tracking-[0.13em] text-white"
              >
                Book Site Visit
              </Link>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
