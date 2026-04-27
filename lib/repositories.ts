import { connectDB } from "@/lib/db";
import { Blog } from "@/lib/models/Blog";
import { Lead } from "@/lib/models/Lead";
import { Project } from "@/lib/models/Project";
import { Property } from "@/lib/models/Property";
import { defaultBlogs, defaultProjects, defaultProperties } from "@/lib/mockData";
import { BlogPost, LeadItem, ProjectItem, PropertyItem } from "@/lib/types";

function normalize<T>(value: unknown): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export async function getProperties(): Promise<PropertyItem[]> {
  const conn = await connectDB();
  if (!conn) return defaultProperties;
  const properties = await Property.find().sort({ createdAt: -1 }).lean();
  return properties.length ? normalize<PropertyItem[]>(properties) : defaultProperties;
}

export async function getProjects(): Promise<ProjectItem[]> {
  const conn = await connectDB();
  if (!conn) return defaultProjects;
  const projects = await Project.find().sort({ createdAt: -1 }).lean();
  return projects.length ? normalize<ProjectItem[]>(projects) : defaultProjects;
}

export async function getBlogs(): Promise<BlogPost[]> {
  const conn = await connectDB();
  if (!conn) return defaultBlogs;
  const blogs = await Blog.find().sort({ createdAt: -1 }).lean();
  return blogs.length ? normalize<BlogPost[]>(blogs) : defaultBlogs;
}

export async function getLeads(): Promise<LeadItem[]> {
  const conn = await connectDB();
  if (!conn) return [];
  const leads = await Lead.find().sort({ createdAt: -1 }).lean();
  return normalize<LeadItem[]>(leads);
}
