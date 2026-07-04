import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole, EDITOR_ROLES, ADMIN_ROLES } from "@/lib/api-auth";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const check = await requireAuth();
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    const category = await prisma.placesToGoCategory.findUnique({
      where: { id },
      include: { items: { orderBy: { order: "asc" } } },
    });
    if (!category) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(category);
  } catch {
    return NextResponse.json({ error: "Failed to fetch category" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: Params) {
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
    const { name, slug, contentType, order, items } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Name and slug are required" }, { status: 400 });
    }

    const conflict = await prisma.placesToGoCategory.findFirst({
      where: { OR: [{ name }, { slug }], NOT: { id } },
    });
    if (conflict) {
      return NextResponse.json(
        { error: "A category with this name or slug already exists" },
        { status: 400 }
      );
    }

    const category = await prisma.$transaction(async (tx) => {
      await tx.placesToGoItem.deleteMany({ where: { categoryId: id } });
      return tx.placesToGoCategory.update({
        where: { id },
        data: {
          name,
          slug,
          contentType: contentType || "generic",
          order: order ?? 0,
          ...(items?.length && {
            items: {
              create: items.map((item: any, idx: number) => ({
                name: item.name,
                imageUrl: item.imageUrl,
                linkUrl: item.linkUrl,
                description: item.description ?? null,
                order: item.order ?? idx,
              })),
            },
          }),
        },
        include: { items: { orderBy: { order: "asc" } } },
      });
    });

    return NextResponse.json(category);
  } catch (error) {
    console.error("Error updating category:", error);
    return NextResponse.json({ error: "Failed to update category" }, { status: 500 });
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const check = await requireRole(ADMIN_ROLES);
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    await prisma.placesToGoCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete category" }, { status: 500 });
  }
}
