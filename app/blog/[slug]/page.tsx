import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { getBlogs } from "@/lib/repositories";

interface Params {
  params: { slug: string };
}

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailsPage({ params }: Params) {
  const blogs = await getBlogs();
  const post = blogs.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={post.tags.join(" • ")}
        title={post.title}
        description={post.excerpt}
        image={post.coverImage}
      />

      <article className="bg-ivory py-16 md:py-24">
        <div className="mx-auto w-[min(860px,92%)] rounded-2xl border border-black/10 bg-white p-7 shadow-luxe md:p-10">
          <p className="text-base leading-loose text-charcoal/80 md:text-lg">{post.content}</p>
        </div>
      </article>
    </>
  );
}
