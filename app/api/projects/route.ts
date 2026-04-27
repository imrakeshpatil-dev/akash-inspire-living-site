import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireRoles } from "@/lib/auth";
import { Project } from "@/lib/models/Project";
import { memoryStore } from "@/lib/inMemoryStore";
import { projectSchema } from "@/lib/validators";

export async function GET() {
  const conn = await connectDB();
  const items = conn ? await Project.find().sort({ createdAt: -1 }).lean() : memoryStore.projects;
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const authUser = await requireRoles(request, ["editor"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const parsed = projectSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
  }

  const conn = await connectDB();
  if (!conn) {
    memoryStore.projects.unshift({
      ...parsed.data,
      _id: `project-${Date.now()}`,
      createdAt: new Date().toISOString()
    });
    return NextResponse.json({ ok: true, mode: "memory" }, { status: 201 });
  }

  const created = await Project.create(parsed.data);
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
