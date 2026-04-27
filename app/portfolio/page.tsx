import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getProjects } from "@/lib/repositories";
import { brandMedia } from "@/lib/brandContent";

export const metadata = {
  title: "Project Portfolio",
  description: "Case-study portfolio for construction and interior execution projects in Kalaburagi."
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHero
        eyebrow="Execution Track Record"
        title="Portfolio of Premium Construction and Interior Outcomes"
        description="Every project is engineered around one promise: refined quality with measurable impact."
        image={brandMedia.portfolioHero}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Reveal key={project.title}>
              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-luxe">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-6">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">{project.category}</p>
                  <h2 className="mb-3 text-2xl font-semibold tracking-tight text-charcoal">{project.title}</h2>
                  <p className="mb-2 text-sm leading-relaxed text-charcoal/75">
                    <strong className="text-charcoal">Problem:</strong> {project.problem}
                  </p>
                  <p className="mb-2 text-sm leading-relaxed text-charcoal/75">
                    <strong className="text-charcoal">Solution:</strong> {project.solution}
                  </p>
                  <p className="text-sm leading-relaxed text-charcoal/75">
                    <strong className="text-charcoal">Outcome:</strong> {project.outcome}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
