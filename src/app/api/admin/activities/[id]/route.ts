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
    const activity = await prisma.activity.findUnique({
      where: { id },
      include: { tags: true },
    });
    if (!activity) return NextResponse.json({ error: "Activity not found" }, { status: 404 });
    return NextResponse.json(activity);
  } catch {
    return NextResponse.json({ error: "Failed to fetch activity" }, { status: 500 });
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
    const { title, slug, description, difficulty, durationDays, priceMin, priceMax, coverImageUrl, status } = body;

    if (!title || !slug) {
      return NextResponse.json({ error: "Title and slug are required" }, { status: 400 });
    }

    if (priceMin && priceMax && parseInt(priceMin) > parseInt(priceMax)) {
      return NextResponse.json(
        { error: "Minimum price cannot be greater than maximum price" },
        { status: 400 }
      );
    }

    const existing = await prisma.activity.findFirst({ where: { slug, NOT: { id } } });
    if (existing) {
      return NextResponse.json({ error: "An activity with this slug already exists" }, { status: 400 });
    }

    const activity = await prisma.activity.update({
      where: { id },
      data: {
        title,
        slug,
        description: description
          ? typeof description === "string" ? { html: description } : description
          : {},
        difficulty: difficulty || null,
        durationDays: durationDays ? parseInt(durationDays) : null,
        priceMin: priceMin ? parseInt(priceMin) : null,
        priceMax: priceMax ? parseInt(priceMax) : null,
        coverImageUrl: coverImageUrl || null,
        status: status || "DRAFT",
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "UPDATE",
          entityType: "Activity",
          entityId: activity.id,
          diff: { title, slug, status },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(activity);
  } catch (error) {
    console.error("Error updating activity:", error);
    return NextResponse.json({ error: "Failed to update activity" }, { status: 500 });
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
    await prisma.activity.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "Activity", entityId: id },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting activity:", error);
    return NextResponse.json({ error: "Failed to delete activity" }, { status: 500 });
  }
}
