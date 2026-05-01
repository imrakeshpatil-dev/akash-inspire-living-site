import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

export default function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  return (
    <article className="premium-surface group rounded-2xl bg-white p-7 shadow-luxe">
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-gold/35 bg-beige/80 text-charcoal premium-gold-glow">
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
