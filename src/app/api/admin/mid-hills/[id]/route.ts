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
    const midHill = await prisma.midHillRegion.findUnique({
      where: { id },
    });

    if (!midHill) {
      return NextResponse.json({ error: "Mid-hill region not found" }, { status: 404 });
    }

    return NextResponse.json(midHill);
  } catch (error) {
    console.error("Error fetching mid-hill region:", error);
    return NextResponse.json({ error: "Failed to fetch mid-hill region" }, { status: 500 });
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
    const { name, slug, province, altitude, population, description, imageUrl, order, highlights, bestTime, access } = body;

    if (slug) {
      const existingMidHill = await prisma.midHillRegion.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingMidHill) {
        return NextResponse.json({ error: "A mid-hill region with this slug already exists" }, { status: 409 });
      }
    }

    const midHill = await prisma.midHillRegion.update({
      where: { id },
      data: {
        name,
        slug,
        province,
        altitude,
        population,
        description,
        imageUrl,
        order,
        highlights,
        bestTime,
        access,
      },
    });

    return NextResponse.json(midHill);
  } catch (error) {
    console.error("Error updating mid-hill region:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update mid-hill region";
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
    await prisma.midHillRegion.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting mid-hill region:", error);
    return NextResponse.json({ error: "Failed to delete mid-hill region" }, { status: 500 });
  }
}
