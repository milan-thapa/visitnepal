import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole, EDITOR_ROLES, ADMIN_ROLES } from "@/lib/api-auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireAuth();
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    const navItem = await prisma.navigationItem.findUnique({
      where: { id },
      include: {
        children: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!navItem) {
      return NextResponse.json({ error: "Navigation item not found" }, { status: 404 });
    }

    return NextResponse.json(navItem);
  } catch (error) {
    console.error("Error fetching navigation item:", error);
    return NextResponse.json({ error: "Failed to fetch navigation item" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(EDITOR_ROLES);
  if (!check.ok) return check.response;

  const { id } = await params;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { label, href, order, parentId } = body;

    if (!label || !href) {
      return NextResponse.json({ error: "Label and href are required" }, { status: 400 });
    }

    const navItem = await prisma.navigationItem.update({
      where: { id },
      data: {
        label,
        href,
        order: order || 0,
        parentId: parentId || null,
      },
    });

    return NextResponse.json(navItem);
  } catch (error) {
    console.error("Error updating navigation item:", error);
    return NextResponse.json({ error: "Failed to update navigation item" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(ADMIN_ROLES);
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    await prisma.navigationItem.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting navigation item:", error);
    return NextResponse.json({ error: "Failed to delete navigation item" }, { status: 500 });
  }
}
