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
    const story = await prisma.story.findUnique({ where: { id } });
    if (!story) return NextResponse.json({ error: "Story not found" }, { status: 404 });
    return NextResponse.json(story);
  } catch {
    return NextResponse.json({ error: "Failed to fetch story" }, { status: 500 });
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
    const { title, slug, excerpt, content, category, coverImage, status, publishAt } = body;

    if (!title || !slug || !excerpt) {
      return NextResponse.json({ error: "Title, slug, and excerpt are required" }, { status: 400 });
    }

    const existing = await prisma.story.findFirst({ where: { slug, NOT: { id } } });
    if (existing) {
      return NextResponse.json({ error: "A story with this slug already exists" }, { status: 400 });
    }

    const story = await prisma.story.update({
      where: { id },
      data: {
        title,
        slug,
        excerpt,
        content: content
          ? typeof content === "string" ? { html: content } : content
          : {},
        category: category || "General",
        coverImage: coverImage ?? undefined,
        status: status || "DRAFT",
        publishAt: publishAt ? new Date(publishAt) : null,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "UPDATE",
          entityType: "Story",
          entityId: story.id,
          diff: { title, slug, status },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(story);
  } catch (error) {
    console.error("Error updating story:", error);
    return NextResponse.json({ error: "Failed to update story" }, { status: 500 });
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
    await prisma.story.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "Story", entityId: id },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting story:", error);
    return NextResponse.json({ error: "Failed to delete story" }, { status: 500 });
  }
}
