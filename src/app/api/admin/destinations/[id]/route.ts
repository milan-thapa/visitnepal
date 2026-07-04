import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole, EDITOR_ROLES, ADMIN_ROLES } from "@/lib/api-auth";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireAuth();
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    const destination = await prisma.destination.findUnique({
      where: { id },
      include: { tags: true, gallery: true },
    });
    if (!destination) {
      return NextResponse.json({ error: "Destination not found" }, { status: 404 });
    }
    return NextResponse.json(destination);
  } catch {
    return NextResponse.json({ error: "Failed to fetch destination" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(EDITOR_ROLES);
  if (!check.ok) return check.response;
  const { userId } = check.result;

  const { id } = await params;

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

    if (!title || !slug || !region || !shortDesc) {
      return NextResponse.json(
        { error: "Title, slug, region, and shortDesc are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.destination.findFirst({
      where: { slug, NOT: { id } },
    });
    if (existing) {
      return NextResponse.json({ error: "A destination with this slug already exists" }, { status: 400 });
    }

    const destination = await prisma.destination.update({
      where: { id },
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
          action: "UPDATE",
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
    console.error("Error updating destination:", error);
    return NextResponse.json({ error: "Failed to update destination" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(ADMIN_ROLES);
  if (!check.ok) return check.response;
  const { userId } = check.result;

  const { id } = await params;
  try {
    await prisma.destination.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "DELETE",
          entityType: "Destination",
          entityId: id,
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting destination:", error);
    return NextResponse.json({ error: "Failed to delete destination" }, { status: 500 });
  }
}
