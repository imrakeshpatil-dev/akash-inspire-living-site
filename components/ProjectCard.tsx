import Image from "next/image";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  location?: string;
}

export default function ProjectCard({ title, category, image, location }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-black/10 bg-charcoal">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/10 via-charcoal/20 to-charcoal/75" />
      <div className="absolute inset-x-5 bottom-5 z-10">
        <p className="mb-2 inline-flex rounded-full bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-beige">
          {category}
        </p>
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        {location && <p className="mt-1 text-sm text-white/85">{location}</p>}
      </div>
    </article>
  );
}
