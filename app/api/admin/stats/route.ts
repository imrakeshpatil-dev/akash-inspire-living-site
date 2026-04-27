import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireRoles } from "@/lib/auth";
import { Blog } from "@/lib/models/Blog";
import { Lead } from "@/lib/models/Lead";
import { Project } from "@/lib/models/Project";
import { Property } from "@/lib/models/Property";
import { memoryStore } from "@/lib/inMemoryStore";

export async function GET(request: NextRequest) {
  const authUser = await requireRoles(request, ["viewer"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conn = await connectDB();

  if (!conn) {
    return NextResponse.json({
      stats: {
        totalLeads: memoryStore.leads.length,
        totalProperties: memoryStore.properties.length,
        totalProjects: memoryStore.projects.length,
        totalBlogs: memoryStore.blogs.length,
        recentLeads: memoryStore.leads.slice(-10).reverse()
      }
    });
  }

  const [totalLeads, totalProperties, totalProjects, totalBlogs, recentLeads] = await Promise.all([
    Lead.countDocuments(),
    Property.countDocuments(),
    Project.countDocuments(),
    Blog.countDocuments(),
    Lead.find().sort({ createdAt: -1 }).limit(10).lean()
  ]);

  return NextResponse.json({
    stats: {
      totalLeads,
      totalProperties,
      totalProjects,
      totalBlogs,
      recentLeads
    }
  });
}
