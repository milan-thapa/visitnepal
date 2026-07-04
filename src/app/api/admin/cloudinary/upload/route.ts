import { type NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { createHash } from "crypto";

export const dynamic = "force-dynamic";

/** Allowed MIME types for uploads */
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
]);

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const folder = (formData.get("folder") as string) || "visit-nepal/general";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only image files (JPEG, PNG, WEBP, GIF, AVIF, SVG) are allowed" },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json({ error: "File size exceeds 10 MB" }, { status: 400 });
    }

    // Sanitise folder path — prevent path traversal
    const safeFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, "").slice(0, 120);

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      console.error("Cloudinary env vars missing");
      return NextResponse.json(
        { error: "Image upload service is not configured." },
        { status: 500 }
      );
    }

    // Build signed upload — SHA1(sorted-params + api_secret)
    const timestamp = Math.floor(Date.now() / 1000);
    const paramsToSign = `folder=${safeFolder}&timestamp=${timestamp}`;
    const signature = createHash("sha1")
      .update(paramsToSign + apiSecret)
      .digest("hex");

    const arrayBuffer = await file.arrayBuffer();
    const blob = new Blob([arrayBuffer], { type: file.type });

    const upload = new FormData();
    upload.append("file", blob, file.name || "image");
    upload.append("folder", safeFolder);
    upload.append("timestamp", String(timestamp));
    upload.append("api_key", apiKey);
    upload.append("signature", signature);

    const cloudRes = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      { method: "POST", body: upload }
    );

    const result = await cloudRes.json();

    if (!cloudRes.ok) {
      console.error("Cloudinary upload error:", result);
      return NextResponse.json(
        { error: result?.error?.message || "Cloudinary upload failed" },
        { status: cloudRes.status }
      );
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("Upload route error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
