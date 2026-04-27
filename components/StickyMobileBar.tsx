import { brandContact } from "@/lib/brandContent";

export default function StickyMobileBar() {
  const phone = process.env.NEXT_PUBLIC_PHONE || brandContact.phone;
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP || brandContact.whatsapp).replace("+", "");

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 gap-2 border-t border-black/10 bg-ivory/95 p-2 backdrop-blur md:hidden">
      <a
        className="inline-flex items-center justify-center rounded-xl bg-charcoal px-3 py-3 text-sm font-semibold text-white"
        href={`tel:${phone}`}
      >
        Call
      </a>
      <a
        className="inline-flex items-center justify-center rounded-xl border border-charcoal/20 bg-white px-3 py-3 text-sm font-semibold text-charcoal"
        href={`https://wa.me/${whatsapp}?text=Hi%2C%20I%20want%20a%20quote.`}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp
      </a>
    </div>
  );
}
