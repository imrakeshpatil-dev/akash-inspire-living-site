import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireRoles } from "@/lib/auth";
import { Property } from "@/lib/models/Property";
import { memoryStore } from "@/lib/inMemoryStore";
import { propertySchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const location = searchParams.get("location")?.toLowerCase();
  const maxPrice = Number(searchParams.get("maxPrice") || 0);

  const conn = await connectDB();
  const source = conn ? await Property.find().sort({ createdAt: -1 }).lean() : memoryStore.properties;

  const items = source.filter((property) => {
    const typeMatch = !type || type === "all" || property.type === type;
    const locationMatch = !location || property.location.toLowerCase().includes(location);
    const priceMatch = !maxPrice || property.price <= maxPrice;
    return typeMatch && locationMatch && priceMatch;
  });

  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const authUser = await requireRoles(request, ["editor"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await request.json();
  const parsed = propertySchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
  }

  const cleanData = {
    ...parsed.data,
    videoUrl: parsed.data.videoUrl || undefined,
    mapUrl: parsed.data.mapUrl || undefined
  };

  const conn = await connectDB();

  if (!conn) {
    memoryStore.properties.unshift({
      ...cleanData,
      _id: `property-${Date.now()}`,
      createdAt: new Date().toISOString()
    });
    return NextResponse.json({ ok: true, mode: "memory" }, { status: 201 });
  }

  const created = await Property.create(cleanData);
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
