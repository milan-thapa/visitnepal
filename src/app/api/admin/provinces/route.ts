import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const provinces = await prisma.province.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(provinces);
  } catch (error) {
    console.error("Error fetching provinces:", error);
    return NextResponse.json({ error: "Failed to fetch provinces" }, { status: 500 });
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
    const { name, slug, capital, area, population, imageUrl, order, description, districts, highlights, attractions } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Check if slug already exists
    const existingProvince = await prisma.province.findUnique({
      where: { slug },
    });

    if (existingProvince) {
      return NextResponse.json({ error: "A province with this slug already exists" }, { status: 409 });
    }

    const province = await prisma.province.create({
      data: {
        name,
        slug,
        capital,
        area,
        population,
        imageUrl,
        order: order || 0,
        description,
        districts,
        highlights,
        attractions,
      },
    });

    return NextResponse.json(province, { status: 201 });
  } catch (error) {
    console.error("Error creating province:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create province";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
