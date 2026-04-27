import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { brandCopy, brandMedia, transformedSpaces } from "@/lib/brandContent";

export const metadata = {
  title: "Interior Design & Execution in Kalaburagi",
  description: "Turnkey interior services for 2BHK and 3BHK homes, from concept design to final installation."
};

const packages = [
  {
    name: "2BHK Smart Package",
    price: "Starts ₹6.5L",
    features: ["Modular kitchen", "2 wardrobes", "TV unit", "False ceiling basics", "15-year modular warranty"]
  },
  {
    name: "3BHK Premium Package",
    price: "Starts ₹9.8L",
    features: ["Premium modular kitchen", "3 wardrobes", "Designer lighting", "Feature walls + decor"]
  }
];

export default function InteriorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Design + Execution"
        title="Interior Experiences Crafted for Lifestyle and Prestige"
        description={brandCopy.authorityLine}
        image={brandMedia.interiorsHero}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto w-[min(1180px,92%)]">
          <Reveal>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-charcoal md:text-4xl">Interior Packages</h2>
            <div className="grid gap-4 lg:grid-cols-3">
              {packages.map((pkg) => (
                <article key={pkg.name} className="rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
                  <h3 className="mb-2 text-2xl font-semibold tracking-tight text-charcoal">{pkg.name}</h3>
                  <p className="mb-4 text-base font-semibold text-gold">{pkg.price}</p>
                  <ul className="space-y-2 text-sm text-charcoal/75">
                    {pkg.features.map((feature) => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                </article>
              ))}
              <article className="rounded-2xl border border-black/10 bg-charcoal p-7 shadow-luxe">
                <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white">Design Styles</h3>
                <ul className="space-y-2 text-sm text-white/80">
                  <li>Modern Minimal</li>
                  <li>Luxury Contemporary</li>
                  <li>Budget-Optimized Premium</li>
                  <li>{`Transformed spaces: ${transformedSpaces.join(", ")}`}</li>
                </ul>
              </article>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto w-[min(1180px,92%)]">
          <Reveal>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Before / After</p>
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-white md:text-4xl">Transformation That Feels Magazine-Quality</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Image
                src={brandMedia.gallery[0]}
                alt="Before interior transformation"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <Image
                src={brandMedia.gallery[2]}
                alt="After interior transformation"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-beige/35 py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 lg:grid-cols-2">
          <Reveal>
            <LeadForm type="quote" service="interiors" title="Get Interior Quote" />
          </Reveal>
          <Reveal>
            <LeadForm type="site-visit" service="interiors" title="Book Interior Site Visit" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
