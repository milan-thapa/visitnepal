import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole, EDITOR_ROLES } from "@/lib/api-auth";

type Params = { params: Promise<{ itemId: string }> };

export async function GET(_req: Request, { params }: Params) {
  const check = await requireAuth();
  if (!check.ok) return check.response;

  const { itemId } = await params;
  try {
    const item = await prisma.placesToGoItem.findUnique({ where: { id: itemId } });
    if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });
    return NextResponse.json(item);
  } catch {
    return NextResponse.json({ error: "Failed to fetch item" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Params) {
  const check = await requireRole(EDITOR_ROLES);
  if (!check.ok) return check.response;

  const { itemId } = await params;
  try {
    const body = await req.json();
    // Only allow updating known safe fields — never pass raw body to Prisma
    const { name, imageUrl, linkUrl, description, order, content, highlights, quickFacts } = body;

    const item = await prisma.placesToGoItem.update({
      where: { id: itemId },
      data: {
        ...(name !== undefined && { name }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(linkUrl !== undefined && { linkUrl }),
        ...(description !== undefined && { description }),
        ...(order !== undefined && { order: Number(order) }),
        ...(content !== undefined && { content }),
        ...(highlights !== undefined && { highlights }),
        ...(quickFacts !== undefined && { quickFacts }),
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    console.error("Error updating item:", error);
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const check = await requireRole(EDITOR_ROLES);
  if (!check.ok) return check.response;

  const { itemId } = await params;
  try {
    await prisma.placesToGoItem.delete({ where: { id: itemId } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete item" }, { status: 500 });
  }
}
