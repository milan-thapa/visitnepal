import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const destinations = await prisma.destination.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        region: true,
        status: true,
        coverImageUrl: true,
        updatedAt: true,
        createdAt: true,
      },
    });
    return NextResponse.json(destinations);
  } catch (error) {
    console.error("Error fetching destinations:", error);
    return NextResponse.json({ error: "Failed to fetch destinations" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;
  const { userId } = check.result;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const {
      title, slug, region, shortDesc, content, coverImageUrl, coverImagePublicId,
      latitude, longitude, altitude, bestSeason, metaTitle, metaDescription,
      ogImageUrl, status, publishAt,
    } = body;

    if (!title || !slug || !region || !shortDesc || !coverImageUrl) {
      return NextResponse.json(
        { error: "Title, slug, region, shortDesc, and cover image are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.destination.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "A destination with this slug already exists" }, { status: 400 });
    }

    const destination = await prisma.destination.create({
      data: {
        title,
        slug,
        region,
        shortDesc,
        content: content ? (typeof content === "string" ? { html: content } : content) : {},
        coverImageUrl,
        coverImagePublicId: coverImagePublicId || "",
        latitude: latitude ? parseFloat(latitude) : null,
        longitude: longitude ? parseFloat(longitude) : null,
        altitude: altitude || null,
        bestSeason: bestSeason || null,
        metaTitle: metaTitle || null,
        metaDescription: metaDescription || null,
        ogImageUrl: ogImageUrl || null,
        status: status || "DRAFT",
        publishAt: publishAt ? new Date(publishAt) : null,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "CREATE",
          entityType: "Destination",
          entityId: destination.id,
          diff: { title, slug, status },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(destination);
  } catch (error) {
    console.error("Error creating destination:", error);
    return NextResponse.json({ error: "Failed to create destination" }, { status: 500 });
  }
}
