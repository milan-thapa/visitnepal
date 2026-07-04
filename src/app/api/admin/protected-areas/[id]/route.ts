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
    const protectedArea = await prisma.protectedArea.findUnique({
      where: { id },
    });

    if (!protectedArea) {
      return NextResponse.json({ error: "Protected area not found" }, { status: 404 });
    }

    return NextResponse.json(protectedArea);
  } catch (error) {
    console.error("Error fetching protected area:", error);
    return NextResponse.json({ error: "Failed to fetch protected area" }, { status: 500 });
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
    const { name, slug, location, area, established, type, description, imageUrl, order, highlights, wildlife, bestActivities, visitingInfo } = body;

    if (slug) {
      const existingProtectedArea = await prisma.protectedArea.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingProtectedArea) {
        return NextResponse.json({ error: "A protected area with this slug already exists" }, { status: 409 });
      }
    }

    const protectedArea = await prisma.protectedArea.update({
      where: { id },
      data: {
        name,
        slug,
        location,
        area,
        established: parseInt(established) || 0,
        type,
        description,
        imageUrl,
        order,
        highlights,
        wildlife,
        bestActivities,
        visitingInfo,
      },
    });

    return NextResponse.json(protectedArea);
  } catch (error) {
    console.error("Error updating protected area:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update protected area";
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
    await prisma.protectedArea.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting protected area:", error);
    return NextResponse.json({ error: "Failed to delete protected area" }, { status: 500 });
  }
}
