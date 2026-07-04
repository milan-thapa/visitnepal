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
    const page = await prisma.page.findUnique({ where: { id } });
    if (!page) return NextResponse.json({ error: "Page not found" }, { status: 404 });
    return NextResponse.json(page);
  } catch {
    return NextResponse.json({ error: "Failed to fetch page" }, { status: 500 });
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
    const { title, slug, status, blocks } = body;

    if (!title || !slug) {
      return NextResponse.json({ error: "Title and slug are required" }, { status: 400 });
    }

    const conflict = await prisma.page.findFirst({ where: { slug, NOT: { id } } });
    if (conflict) {
      return NextResponse.json({ error: "A page with this slug already exists" }, { status: 400 });
    }

    const page = await prisma.page.update({
      where: { id },
      data: { title, slug, status, blocks },
    });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "UPDATE", entityType: "Page", entityId: page.id, diff: { title, slug, status } },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return NextResponse.json(page);
  } catch (error) {
    console.error("Error updating page:", error);
    return NextResponse.json({ error: "Failed to update page" }, { status: 500 });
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
    await prisma.page.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "Page", entityId: id },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting page:", error);
    return NextResponse.json({ error: "Failed to delete page" }, { status: 500 });
  }
}
