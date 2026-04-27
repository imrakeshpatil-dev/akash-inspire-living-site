import Link from "next/link";
import { brandContact } from "@/lib/brandContent";

export default function SiteFooter() {
  const phone = process.env.NEXT_PUBLIC_PHONE || brandContact.phone;
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP || brandContact.whatsapp).replace("+", "");

  return (
    <footer className="mt-16 bg-charcoal py-12 text-white">
      <div className="mx-auto grid w-[min(1180px,92%)] gap-8 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-semibold">Akash Inspire Living</h3>
          <p className="text-sm leading-relaxed text-white/75">
            A premium construction, interiors, and real estate brand serving Kalaburagi with strategic planning and
            high-end execution.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-gold">Explore</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>
              <Link href="/services/construction">Construction</Link>
            </li>
            <li>
              <Link href="/services/interiors">Interiors</Link>
            </li>
            <li>
              <Link href="/services/real-estate">Real Estate</Link>
            </li>
            <li>
              <Link href="/portfolio">Portfolio</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-gold">Connect</h4>
          <p className="text-sm text-white/80">{brandContact.officeAddress}</p>
          <p className="mt-2 text-sm text-white/80">
            <a href={`tel:${phone}`}>{phone}</a>
          </p>
          <p className="mt-2 text-sm text-white/80">
            <a href={`mailto:${brandContact.email}`}>{brandContact.email}</a>
          </p>
          <p className="mt-2 text-sm text-white/80">
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp Conversation
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 w-[min(1180px,92%)] border-t border-white/10 pt-5 text-xs uppercase tracking-[0.12em] text-white/50">
        © {new Date().getFullYear()} Akash Inspire Living
      </div>
    </footer>
  );
}
