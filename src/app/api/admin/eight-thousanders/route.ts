import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const eightThousanders = await prisma.eightThousander.findMany({
      orderBy: { order: "asc" },
    });

    return NextResponse.json(eightThousanders);
  } catch (error) {
    console.error("Error fetching eight-thousanders:", error);
    return NextResponse.json({ error: "Failed to fetch eight-thousanders" }, { status: 500 });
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
    const { name, slug, nepaliName, height, location, firstClimbed, difficulty, description, imageUrl, order, highlights, bestSeason, duration, permitRequired, baseCamp } = body;

    if (!name || !slug) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const existingEightThousander = await prisma.eightThousander.findUnique({
      where: { slug },
    });

    if (existingEightThousander) {
      return NextResponse.json({ error: "An eight-thousander with this slug already exists" }, { status: 409 });
    }

    const eightThousander = await prisma.eightThousander.create({
      data: {
        name,
        slug,
        nepaliName,
        height,
        location,
        firstClimbed: parseInt(firstClimbed) || 0,
        difficulty,
        description,
        imageUrl,
        order: order || 0,
        highlights,
        bestSeason,
        duration,
        permitRequired,
        baseCamp,
      },
    });

    return NextResponse.json(eightThousander, { status: 201 });
  } catch (error) {
    console.error("Error creating eight-thousander:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to create eight-thousander";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
