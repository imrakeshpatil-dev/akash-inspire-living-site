interface TestimonialCardProps {
  name: string;
  quote: string;
}

export default function TestimonialCard({ name, quote }: TestimonialCardProps) {
  return (
    <article className="premium-surface rounded-2xl border border-black/10 bg-white p-7 shadow-luxe">
      <p className="mb-6 text-base leading-relaxed text-charcoal/80">“{quote}”</p>
      <p className="text-sm font-semibold tracking-wide text-charcoal">{name}</p>
    </article>
  );
}
