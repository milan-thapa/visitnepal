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
    const city = await prisma.city.findUnique({
      where: { id },
    });

    if (!city) {
      return NextResponse.json({ error: "City not found" }, { status: 404 });
    }

    return NextResponse.json(city);
  } catch (error) {
    console.error("Error fetching city:", error);
    return NextResponse.json({ error: "Failed to fetch city" }, { status: 500 });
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
    const { name, slug, province, population, type, description, imageUrl, order, bestTime, transportation } = body;

    if (slug) {
      const existingCity = await prisma.city.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingCity) {
        return NextResponse.json({ error: "A city with this slug already exists" }, { status: 409 });
      }
    }

    const city = await prisma.city.update({
      where: { id },
      data: {
        name,
        slug,
        province,
        population,
        type,
        description,
        imageUrl,
        order,
        bestTime,
        transportation,
      },
    });

    return NextResponse.json(city);
  } catch (error) {
    console.error("Error updating city:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update city";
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
    await prisma.city.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting city:", error);
    return NextResponse.json({ error: "Failed to delete city" }, { status: 500 });
  }
}
