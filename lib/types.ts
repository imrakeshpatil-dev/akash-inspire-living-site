export type ServiceCategory = "construction" | "interiors" | "real-estate";

export type UserRole = "superadmin" | "admin" | "editor" | "viewer";

export interface PropertyItem {
  _id?: string;
  title: string;
  location: string;
  type: "plot" | "villa" | "resale" | "commercial";
  price: number;
  areaSqft: number;
  bedrooms?: number;
  bathrooms?: number;
  description: string;
  coverImage: string;
  images: string[];
  videoUrl?: string;
  mapUrl?: string;
  featured?: boolean;
  status: "available" | "sold" | "under-development";
  createdAt?: string;
}

export interface ProjectItem {
  _id?: string;
  title: string;
  category: "construction" | "interiors";
  location: string;
  problem: string;
  solution: string;
  outcome: string;
  image: string;
  gallery?: string[];
  createdAt?: string;
}

export interface BlogPost {
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  tags: string[];
  content: string;
  createdAt?: string;
}

export interface LeadItem {
  _id?: string;
  fullName: string;
  phone: string;
  email?: string;
  service: ServiceCategory;
  message: string;
  budget?: string;
  location?: string;
  type: "quote" | "site-visit";
  source: string;
  createdAt?: string;
}

export interface AuthUser {
  id?: string;
  name?: string;
  email: string;
  role: UserRole;
}
