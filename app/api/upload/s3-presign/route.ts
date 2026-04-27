import { randomUUID } from "crypto";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { requireRoles } from "@/lib/auth";

function sanitizeFileName(fileName: string) {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
}

export async function POST(request: NextRequest) {
  const authUser = await requireRoles(request, ["editor"]);
  if (!authUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const region = process.env.AWS_REGION;
  const bucket = process.env.AWS_S3_BUCKET;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;

  if (!region || !bucket || !accessKeyId || !secretAccessKey) {
    return NextResponse.json(
      {
        error:
          "S3 is not configured. Missing AWS_REGION, AWS_S3_BUCKET, AWS_ACCESS_KEY_ID, or AWS_SECRET_ACCESS_KEY."
      },
      { status: 400 }
    );
  }

  const payload = await request.json().catch(() => ({}));
  const originalName = typeof payload.filename === "string" ? payload.filename : "upload";
  const contentType = typeof payload.contentType === "string" ? payload.contentType : "application/octet-stream";
  const folder = typeof payload.folder === "string" && payload.folder.trim() ? payload.folder.trim() : "uploads";

  const extension = path.extname(originalName) || "";
  const safeName = sanitizeFileName(path.basename(originalName, extension));
  const key = `${folder}/${Date.now()}-${safeName}-${randomUUID()}${extension}`;

  const s3 = new S3Client({
    region,
    credentials: {
      accessKeyId,
      secretAccessKey
    }
  });

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType
  });

  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 120 });

  const publicBase = process.env.AWS_S3_PUBLIC_BASE_URL || `https://${bucket}.s3.${region}.amazonaws.com`;

  return NextResponse.json({
    uploadUrl,
    key,
    fileUrl: `${publicBase}/${key}`
  });
}
