import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function POST(req: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const body = await req.json();
    const { categories } = body;

    if (!Array.isArray(categories)) {
      return NextResponse.json({ error: "categories must be an array" }, { status: 400 });
    }

    // Validate each entry has id + order before touching the DB
    for (const cat of categories) {
      if (typeof cat.id !== "string" || typeof cat.order !== "number") {
        return NextResponse.json(
          { error: "Each category must have a string id and numeric order" },
          { status: 400 }
        );
      }
    }

    // Update all orders in a single transaction
    await prisma.$transaction(
      categories.map((cat: { id: string; order: number }) =>
        prisma.placesToGoCategory.update({
          where: { id: cat.id },
          data: { order: cat.order },
        })
      )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Reorder error:", error);
    return NextResponse.json({ error: "Failed to reorder categories" }, { status: 500 });
  }
}
