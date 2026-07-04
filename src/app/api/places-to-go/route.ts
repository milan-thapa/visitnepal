import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/places-to-go — public, used by server wrapper as a fallback
export async function GET() {
  try {
    const categories = await prisma.placesToGoCategory.findMany({
      orderBy: { order: "asc" },
      include: {
        items: { orderBy: { order: "asc" } },
      },
    });
    return NextResponse.json(categories);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
