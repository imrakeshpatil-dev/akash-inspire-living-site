import { z } from "zod";

export const leadSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(10),
  email: z.string().email().optional().or(z.literal("")),
  service: z.enum(["construction", "interiors", "real-estate"]),
  message: z.string().min(8),
  budget: z.string().optional(),
  location: z.string().optional(),
  type: z.enum(["quote", "site-visit"]),
  source: z.string().default("website")
});

export const propertySchema = z.object({
  title: z.string().min(3),
  location: z.string().min(3),
  type: z.enum(["plot", "villa", "resale", "commercial"]),
  price: z.coerce.number().positive(),
  areaSqft: z.coerce.number().positive(),
  bedrooms: z.coerce.number().optional(),
  bathrooms: z.coerce.number().optional(),
  description: z.string().min(10),
  coverImage: z.string().url(),
  images: z.array(z.string().url()).min(1),
  videoUrl: z.string().url().optional().or(z.literal("")),
  mapUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().optional(),
  status: z.enum(["available", "sold", "under-development"])
});

export const projectSchema = z.object({
  title: z.string().min(3),
  category: z.enum(["construction", "interiors"]),
  location: z.string().min(3),
  problem: z.string().min(10),
  solution: z.string().min(10),
  outcome: z.string().min(10),
  image: z.string().url(),
  gallery: z.array(z.string().url()).optional()
});

export const blogSchema = z.object({
  slug: z.string().min(3),
  title: z.string().min(3),
  excerpt: z.string().min(10),
  coverImage: z.string().url(),
  tags: z.array(z.string()).min(1),
  content: z.string().min(30)
});
