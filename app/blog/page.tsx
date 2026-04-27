import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getBlogs } from "@/lib/repositories";
import { brandMedia } from "@/lib/brandContent";

export const metadata = {
  title: "Blog & Guides",
  description: "Construction, interiors, and real estate guides focused on Kalaburagi and nearby markets."
};

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <>
      <PageHero
        eyebrow="Knowledge Hub"
        title="Premium Construction and Real Estate Intelligence"
        description="Insight-led content to help clients make high-confidence decisions on design, build, and property investments."
        image={brandMedia.blogHero}
      />

      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto grid w-[min(1180px,92%)] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((post) => (
            <Reveal key={post.slug}>
              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-luxe transition duration-200 hover:-translate-y-1">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  width={1200}
                  height={750}
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="p-6">
                  <h2 className="mb-3 text-2xl font-semibold tracking-tight text-charcoal">{post.title}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-charcoal/75">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold uppercase tracking-[0.13em] text-charcoal transition hover:text-gold"
                  >
                    Read Article
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
