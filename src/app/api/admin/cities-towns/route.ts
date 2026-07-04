import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const cities = await prisma.city.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(cities);
  } catch (error) {
    console.error("Error fetching cities:", error);
    return NextResponse.json({ error: "Failed to fetch cities" }, { status: 500 });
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
    const { name, slug, province, population, type, description, imageUrl, order, bestTime, transportation } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingCity = await prisma.city.findUnique({
      where: { slug },
    });

    if (existingCity) {
      return NextResponse.json({ error: "A city with this slug already exists" }, { status: 409 });
    }

    const city = await prisma.city.create({
      data: {
        name,
        slug,
        province,
        population,
        type,
        description,
        imageUrl,
        order: order || 0,
        bestTime,
        transportation,
      },
    });

    return NextResponse.json(city, { status: 201 });
  } catch (error) {
    console.error("Error creating city:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create city";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
