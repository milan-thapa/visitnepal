import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, EDITOR_ROLES } from "@/lib/api-auth";

type Params = { params: Promise<{ id: string }> };

export async function POST(request: Request, { params }: Params) {
  const check = await requireRole(EDITOR_ROLES);
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    const body = await request.json();
    const { name, imageUrl, linkUrl, description, order } = body;

    if (!name || !imageUrl || !linkUrl) {
      return NextResponse.json(
        { error: "name, imageUrl, and linkUrl are required" },
        { status: 400 }
      );
    }

    const item = await prisma.placesToGoItem.create({
      data: {
        name,
        imageUrl,
        linkUrl,
        description: description ?? null,
        order: order ?? 0,
        categoryId: id,
      },
    });
    return NextResponse.json(item);
  } catch (error) {
    console.error("Error creating item:", error);
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 });
  }
}
