import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { requireRoles } from "@/lib/auth";
import { Project } from "@/lib/models/Project";
import { memoryStore } from "@/lib/inMemoryStore";
import { projectSchema } from "@/lib/validators";

interface Params {
  params: { id: string };
}

export async function GET(_: NextRequest, { params }: Params) {
  const conn = await connectDB();

  if (!conn) {
    const item = memoryStore.projects.find((p) => p._id === params.id);
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ item });
  }

  if (!Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const item = await Project.findById(params.id).lean();
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PUT(request: NextRequest, { params }: Params) {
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
    const index = memoryStore.projects.findIndex((p) => p._id === params.id);
    if (index < 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    memoryStore.projects[index] = { ...memoryStore.projects[index], ...parsed.data };
    return NextResponse.json({ ok: true, item: memoryStore.projects[index] });
  }

  if (!Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const item = await Project.findByIdAndUpdate(params.id, parsed.data, { new: true }).lean();
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true, item });
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const authUser = await requireRoles(request, ["admin"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conn = await connectDB();

  if (!conn) {
    const index = memoryStore.projects.findIndex((p) => p._id === params.id);
    if (index < 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    memoryStore.projects.splice(index, 1);
    return NextResponse.json({ ok: true });
  }

  if (!Types.ObjectId.isValid(params.id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  const item = await Project.findByIdAndDelete(params.id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
