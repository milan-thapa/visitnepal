import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const assets = await prisma.mediaAsset.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(assets);
  } catch {
    return NextResponse.json({ error: "Failed to fetch media assets" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { publicId, url, width, height, altText } = body;

    if (!publicId || !url) {
      return NextResponse.json({ error: "publicId and url are required" }, { status: 400 });
    }

    const asset = await prisma.mediaAsset.create({
      data: {
        publicId,
        url,
        width: width ?? null,
        height: height ?? null,
        altText: altText ?? null,
      },
    });
    return NextResponse.json(asset);
  } catch (error) {
    console.error("Media save error:", error);
    return NextResponse.json({ error: "Failed to save media asset" }, { status: 500 });
  }
}
