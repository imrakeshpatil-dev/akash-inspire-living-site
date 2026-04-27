import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getBlogs } from "@/lib/repositories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogs();
  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/portfolio",
    "/blog",
    "/services/construction",
    "/services/interiors",
    "/services/real-estate"
  ];

  const staticMaps = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8
  }));

  const blogMaps = blogs.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: post.createdAt ? new Date(post.createdAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  return [...staticMaps, ...blogMaps];
}
