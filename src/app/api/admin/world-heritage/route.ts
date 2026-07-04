import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const worldHeritageSites = await prisma.worldHeritageSite.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(worldHeritageSites);
  } catch (error) {
    console.error("Error fetching world heritage sites:", error);
    return NextResponse.json({ error: "Failed to fetch world heritage sites" }, { status: 500 });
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
    const { name, slug, location, year, type, description, imageUrl, order, highlights, visitingInfo, nearbyAttractions } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingWorldHeritage = await prisma.worldHeritageSite.findUnique({
      where: { slug },
    });

    if (existingWorldHeritage) {
      return NextResponse.json({ error: "A world heritage site with this slug already exists" }, { status: 409 });
    }

    const worldHeritage = await prisma.worldHeritageSite.create({
      data: {
        name,
        slug,
        location,
        year: parseInt(year) || 0,
        type,
        description,
        imageUrl,
        order: order || 0,
        highlights,
        visitingInfo,
        nearbyAttractions,
      },
    });

    return NextResponse.json(worldHeritage, { status: 201 });
  } catch (error) {
    console.error("Error creating world heritage site:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create world heritage site";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
