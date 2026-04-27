import { defaultBlogs, defaultProjects, defaultProperties } from "@/lib/mockData";
import { BlogPost, LeadItem, ProjectItem, PropertyItem } from "@/lib/types";

export const memoryStore: {
  leads: LeadItem[];
  properties: PropertyItem[];
  projects: ProjectItem[];
  blogs: BlogPost[];
} = {
  leads: [],
  properties: structuredClone(defaultProperties),
  projects: structuredClone(defaultProjects),
  blogs: structuredClone(defaultBlogs)
};
