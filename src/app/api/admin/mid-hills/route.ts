import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const midHills = await prisma.midHillRegion.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(midHills);
  } catch (error) {
    console.error("Error fetching mid-hill regions:", error);
    return NextResponse.json({ error: "Failed to fetch mid-hill regions" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { name, slug, province, altitude, population, description, imageUrl, order, highlights, bestTime, access } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingMidHill = await prisma.midHillRegion.findUnique({
      where: { slug },
    });

    if (existingMidHill) {
      return NextResponse.json({ error: "A mid-hill region with this slug already exists" }, { status: 409 });
    }

    const midHill = await prisma.midHillRegion.create({
      data: {
        name,
        slug,
        province,
        altitude,
        population,
        description,
        imageUrl,
        order: order || 0,
        highlights,
        bestTime,
        access,
      },
    });

    return NextResponse.json(midHill, { status: 201 });
  } catch (error) {
    console.error("Error creating mid-hill region:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create mid-hill region";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
