import PropertySearch from "@/components/PropertySearch";
import LeadForm from "@/components/LeadForm";
import SchemaScript from "@/components/SchemaScript";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getProperties } from "@/lib/repositories";
import { brandMedia } from "@/lib/brandContent";

export const metadata = {
  title: "Real Estate Listings in Kalaburagi",
  description: "Explore plots, villas, and resale properties with filters for budget, location, and property type."
};

export default async function RealEstatePage() {
  const properties = await getProperties();

  const listingSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: properties.slice(0, 10).map((property, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Residence",
        name: property.title,
        address: property.location,
        description: property.description
      }
    }))
  };

  return (
    <>
      <SchemaScript data={listingSchema} />

      <PageHero
        eyebrow="Kalaburagi Property Discovery"
        title="Acquire High-Potential Real Estate with Strategic Clarity"
        description="Search, shortlist, and evaluate plots, villas, and resale assets with premium advisory support."
        image={brandMedia.realEstateHero}
      />

      <PropertySearch properties={properties} />

      <section className="bg-beige/35 py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 lg:grid-cols-2">
          <Reveal>
            <LeadForm type="site-visit" service="real-estate" title="Book Property Site Visit" />
          </Reveal>

          <Reveal>
            <article className="rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
              <h3 className="mb-3 text-2xl font-semibold tracking-tight text-charcoal">Map-Led Shortlisting</h3>
              <p className="mb-5 text-sm leading-relaxed text-charcoal/75 md:text-base">
                Compare localities, road access, and growth corridors quickly before finalizing physical site visits.
              </p>
              <iframe
                title="Google maps Kalaburagi"
                src={process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED || "https://www.google.com/maps/embed?pb="}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full rounded-xl border border-black/10"
              />
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
