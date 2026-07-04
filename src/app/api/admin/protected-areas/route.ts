import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const protectedAreas = await prisma.protectedArea.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(protectedAreas);
  } catch (error) {
    console.error("Error fetching protected areas:", error);
    return NextResponse.json({ error: "Failed to fetch protected areas" }, { status: 500 });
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
    const { name, slug, location, area, established, type, description, imageUrl, order, highlights, wildlife, bestActivities, visitingInfo } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingProtectedArea = await prisma.protectedArea.findUnique({
      where: { slug },
    });

    if (existingProtectedArea) {
      return NextResponse.json({ error: "A protected area with this slug already exists" }, { status: 409 });
    }

    const protectedArea = await prisma.protectedArea.create({
      data: {
        name,
        slug,
        location,
        area,
        established: parseInt(established) || 0,
        type,
        description,
        imageUrl,
        order: order || 0,
        highlights,
        wildlife,
        bestActivities,
        visitingInfo,
      },
    });

    return NextResponse.json(protectedArea, { status: 201 });
  } catch (error) {
    console.error("Error creating protected area:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create protected area";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
