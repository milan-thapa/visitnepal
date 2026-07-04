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
    const event = await prisma.event.findUnique({ where: { id } });
    if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });
    return NextResponse.json(event);
  } catch {
    return NextResponse.json({ error: "Failed to fetch event" }, { status: 500 });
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
      title, description, category, startDate, endDate,
      recurringYearly, destinationId, coverImageUrl, coverImagePublicId,
    } = body;

    if (!title || !description || !startDate || !endDate) {
      return NextResponse.json(
        { error: "Title, description, start date, and end date are required" },
        { status: 400 }
      );
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    if (end < start) {
      return NextResponse.json(
        { error: "End date must be on or after start date" },
        { status: 400 }
      );
    }

    const event = await prisma.event.update({
      where: { id },
      data: {
        title,
        description,
        category: category || null,
        startDate: start,
        endDate: end,
        recurringYearly: recurringYearly || false,
        destinationId: destinationId || null,
        coverImageUrl: coverImageUrl || null,
        coverImagePublicId: coverImagePublicId || null,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "UPDATE",
          entityType: "Event",
          entityId: event.id,
          diff: { title, startDate, endDate },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(event);
  } catch (error) {
    console.error("Error updating event:", error);
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 });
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
    await prisma.event.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "Event", entityId: id },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting event:", error);
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 });
  }
}
