import { NextRequest, NextResponse } from "next/server";
import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { requireRoles } from "@/lib/auth";
import { Blog } from "@/lib/models/Blog";
import { memoryStore } from "@/lib/inMemoryStore";
import { blogSchema } from "@/lib/validators";

interface Params {
  params: { id: string };
}

export async function GET(_: NextRequest, { params }: Params) {
  const conn = await connectDB();

  if (!conn) {
    const item = memoryStore.blogs.find((p) => p._id === params.id || p.slug === params.id);
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ item });
  }

  if (!Types.ObjectId.isValid(params.id)) {
    const slugItem = await Blog.findOne({ slug: params.id }).lean();
    if (!slugItem) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ item: slugItem });
  }

  const item = await Blog.findById(params.id).lean();
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ item });
}

export async function PUT(request: NextRequest, { params }: Params) {
  const authUser = await requireRoles(request, ["editor"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const parsed = blogSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
  }

  const conn = await connectDB();

  if (!conn) {
    const index = memoryStore.blogs.findIndex((p) => p._id === params.id || p.slug === params.id);
    if (index < 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    memoryStore.blogs[index] = { ...memoryStore.blogs[index], ...parsed.data };
    return NextResponse.json({ ok: true, item: memoryStore.blogs[index] });
  }

  const filter = Types.ObjectId.isValid(params.id) ? { _id: params.id } : { slug: params.id };
  const item = await Blog.findOneAndUpdate(filter, parsed.data, { new: true }).lean();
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
    const index = memoryStore.blogs.findIndex((p) => p._id === params.id || p.slug === params.id);
    if (index < 0) return NextResponse.json({ error: "Not found" }, { status: 404 });
    memoryStore.blogs.splice(index, 1);
    return NextResponse.json({ ok: true });
  }

  const filter = Types.ObjectId.isValid(params.id) ? { _id: params.id } : { slug: params.id };
  const item = await Blog.findOneAndDelete(filter);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
