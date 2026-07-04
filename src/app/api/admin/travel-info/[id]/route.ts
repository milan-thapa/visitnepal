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
    const item = await prisma.travelInfo.findUnique({ where: { id } });
    if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Failed to fetch travel info" }, { status: 500 });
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
    const { title, slug, category, subcategory, content, status, order } = body;

    if (!title || !slug || !category) {
      return NextResponse.json({ error: "Title, slug, and category are required" }, { status: 400 });
    }

    const existing = await prisma.travelInfo.findFirst({ where: { slug, NOT: { id } } });
    if (existing) {
      return NextResponse.json({ error: "Travel info with this slug already exists" }, { status: 400 });
    }

    const contentJson =
      content == null ? {} : typeof content === "string" ? { text: content } : content;

    const travelInfo = await prisma.travelInfo.update({
      where: { id },
      data: {
        title, slug, category,
        subcategory: subcategory || "",
        content: contentJson,
        status: status || "DRAFT",
        order: Number(order) || 0,
      },
    });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "UPDATE", entityType: "TravelInfo", entityId: travelInfo.id, diff: { title, slug, status } },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return NextResponse.json(travelInfo);
  } catch (error) {
    console.error("Error updating travel info:", error);
    return NextResponse.json({ error: "Failed to update travel info" }, { status: 500 });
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
    await prisma.travelInfo.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "TravelInfo", entityId: id },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting travel info:", error);
    return NextResponse.json({ error: "Failed to delete travel info" }, { status: 500 });
  }
}
