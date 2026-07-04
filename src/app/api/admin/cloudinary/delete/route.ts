import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/api-auth";
import { createHash } from "crypto";

export async function POST(request: Request) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  let body: { publicId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { publicId } = body;
  if (!publicId || typeof publicId !== "string") {
    return NextResponse.json({ error: "Public ID is required" }, { status: 400 });
  }

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    console.error("Cloudinary env vars missing");
    return NextResponse.json({ error: "Image service is not configured" }, { status: 500 });
  }

  try {
    const timestamp = Math.floor(Date.now() / 1000);
    const signature = createHash("sha1")
      .update(`public_id=${publicId}&timestamp=${timestamp}${apiSecret}`)
      .digest("hex");

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ public_id: publicId, signature, api_key: apiKey, timestamp }),
      }
    );

    const result = await res.json();

    if (!res.ok) {
      return NextResponse.json(
        { error: result?.error?.message || "Delete failed" },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    return NextResponse.json({ error: "Failed to delete image" }, { status: 500 });
  }
}
