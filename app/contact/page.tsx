import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { brandContact, brandCopy, brandMedia } from "@/lib/brandContent";

export const metadata = {
  title: "Contact Us",
  description: "Get quote, schedule site visit, or speak directly with our construction and property advisors."
};

export default function ContactPage() {
  const phone = process.env.NEXT_PUBLIC_PHONE || brandContact.phone;
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP || brandContact.whatsapp).replace("+", "");

  return (
    <>
      <PageHero
        eyebrow="Let’s Start Your Project"
        title="Speak with Senior Advisors Today"
        description={brandCopy.visionLine}
        image={brandMedia.contactHero}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 lg:grid-cols-2">
          <Reveal>
            <LeadForm type="quote" title="Request Quote" />
          </Reveal>
          <Reveal>
            <LeadForm type="site-visit" title="Book Site Visit" />
          </Reveal>
        </div>
      </section>

      <section className="bg-charcoal py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-4 md:grid-cols-3">
          <a className="rounded-2xl border border-white/15 bg-white/5 p-6 text-white transition duration-200 hover:bg-white/10" href={`tel:${phone}`}>
            <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-gold">Direct Line</p>
            <h3 className="text-2xl font-semibold">Call</h3>
            <p className="mt-2 text-sm text-white/80">{phone}</p>
          </a>
          <a
            className="rounded-2xl border border-white/15 bg-white/5 p-6 text-white transition duration-200 hover:bg-white/10"
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-gold">Fast Response</p>
            <h3 className="text-2xl font-semibold">WhatsApp</h3>
            <p className="mt-2 text-sm text-white/80">Start conversation instantly</p>
          </a>
          <article className="rounded-2xl border border-white/15 bg-white/5 p-6 text-white">
            <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-gold">Office</p>
            <h3 className="text-2xl font-semibold">Kalaburagi</h3>
            <p className="mt-2 text-sm text-white/80">{brandContact.officeAddress}</p>
            <p className="mt-2 text-sm text-white/80">
              <a href={`mailto:${brandContact.email}`}>{brandContact.email}</a>
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
