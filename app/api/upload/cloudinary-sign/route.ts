import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireRoles } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const authUser = await requireRoles(request, ["editor"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json(
      { error: "Cloudinary is not configured. Missing CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET." },
      { status: 400 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const requestedFolder = typeof body.folder === "string" && body.folder.trim() ? body.folder.trim() : undefined;
  const folder = requestedFolder || process.env.CLOUDINARY_FOLDER || "akash-inspire-living";

  const timestamp = Math.floor(Date.now() / 1000);
  const signaturePayload = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(signaturePayload).digest("hex");

  return NextResponse.json({
    cloudName,
    apiKey,
    folder,
    timestamp,
    signature
  });
}
