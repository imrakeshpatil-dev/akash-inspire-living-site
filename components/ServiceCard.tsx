import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  return (
    <article className="group rounded-2xl border border-black/10 bg-white p-7 shadow-luxe transition duration-200 hover:-translate-y-1 hover:border-gold/60">
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-beige text-charcoal">
        {icon}
      </span>
      <h3 className="mb-3 text-xl font-semibold tracking-tight text-charcoal">{title}</h3>
      <p className="mb-5 text-sm leading-relaxed text-charcoal/70">{description}</p>
      <Link href={href} className="text-sm font-semibold tracking-wide text-charcoal transition hover:text-gold">
        Explore Service
      </Link>
    </article>
  );
}
