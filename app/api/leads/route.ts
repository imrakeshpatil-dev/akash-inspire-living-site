import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { requireRoles } from "@/lib/auth";
import { Lead } from "@/lib/models/Lead";
import { memoryStore } from "@/lib/inMemoryStore";
import { sendLeadNotification } from "@/lib/mailer";
import { syncLeadToCrm } from "@/lib/crm";
import { leadSchema } from "@/lib/validators";

export async function GET(request: NextRequest) {
  const authUser = await requireRoles(request, ["viewer"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const conn = await connectDB();
  if (!conn) {
    return NextResponse.json({ items: memoryStore.leads.slice().reverse() });
  }

  const items = await Lead.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = leadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid payload" }, { status: 400 });
  }

  const payload = parsed.data;
  const cleaned = {
    ...payload,
    email: payload.email || undefined
  };

  const conn = await connectDB();
  if (!conn) {
    memoryStore.leads.push({ ...cleaned, _id: `lead-${Date.now()}`, createdAt: new Date().toISOString() });
    await sendLeadNotification(cleaned);
    const crm = await syncLeadToCrm(cleaned);
    return NextResponse.json({ ok: true, mode: "memory", crm }, { status: 201 });
  }

  await Lead.create(cleaned);
  await sendLeadNotification(cleaned);
  const crm = await syncLeadToCrm(cleaned);
  return NextResponse.json({ ok: true, crm }, { status: 201 });
}
