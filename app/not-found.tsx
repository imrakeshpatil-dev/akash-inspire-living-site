import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto w-[min(760px,92%)] rounded-2xl border border-black/10 bg-white p-10 text-center shadow-luxe">
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">404</p>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-charcoal">Page Not Found</h1>
        <p className="mb-7 text-sm leading-relaxed text-charcoal/70 md:text-base">
          The page you’re looking for does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex rounded-xl bg-charcoal px-6 py-3 text-sm font-semibold uppercase tracking-[0.13em] text-white"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
