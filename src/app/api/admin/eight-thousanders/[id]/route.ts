import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAuth, requireRole, EDITOR_ROLES, ADMIN_ROLES } from "@/lib/api-auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireAuth();
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    const eightThousander = await prisma.eightThousander.findUnique({
      where: { id },
    });

    if (!eightThousander) {
      return NextResponse.json({ error: "Eight-thousander not found" }, { status: 404 });
    }

    return NextResponse.json(eightThousander);
  } catch (error) {
    console.error("Error fetching eight-thousander:", error);
    return NextResponse.json({ error: "Failed to fetch eight-thousander" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(EDITOR_ROLES);
  if (!check.ok) return check.response;

  const { id } = await params;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { name, slug, nepaliName, height, location, firstClimbed, difficulty, description, imageUrl, order, highlights, bestSeason, duration, permitRequired, baseCamp } = body;

    if (slug) {
      const existingEightThousander = await prisma.eightThousander.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingEightThousander) {
        return NextResponse.json({ error: "An eight-thousander with this slug already exists" }, { status: 409 });
      }
    }

    const eightThousander = await prisma.eightThousander.update({
      where: { id },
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
        order,
        highlights,
        bestSeason,
        duration,
        permitRequired,
        baseCamp,
      },
    });

    return NextResponse.json(eightThousander);
  } catch (error) {
    console.error("Error updating eight-thousander:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update eight-thousander";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(ADMIN_ROLES);
  if (!check.ok) return check.response;

  const { id } = await params;
  try {
    await prisma.eightThousander.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting eight-thousander:", error);
    return NextResponse.json({ error: "Failed to delete eight-thousander" }, { status: 500 });
  }
}
