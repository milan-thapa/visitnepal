import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const pilgrimageSites = await prisma.pilgrimageSite.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(pilgrimageSites);
  } catch (error) {
    console.error("Error fetching pilgrimage sites:", error);
    return NextResponse.json({ error: "Failed to fetch pilgrimage sites" }, { status: 500 });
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
    const { name, slug, location, religion, significance, description, imageUrl, order, highlights, bestTime, visitingInfo } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingPilgrimageSite = await prisma.pilgrimageSite.findUnique({
      where: { slug },
    });

    if (existingPilgrimageSite) {
      return NextResponse.json({ error: "A pilgrimage site with this slug already exists" }, { status: 409 });
    }

    const pilgrimageSite = await prisma.pilgrimageSite.create({
      data: {
        name,
        slug,
        location,
        religion,
        significance,
        description,
        imageUrl,
        order: order || 0,
        highlights,
        bestTime,
        visitingInfo,
      },
    });

    return NextResponse.json(pilgrimageSite, { status: 201 });
  } catch (error) {
    console.error("Error creating pilgrimage site:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create pilgrimage site";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
