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
    const pilgrimageSite = await prisma.pilgrimageSite.findUnique({
      where: { id },
    });

    if (!pilgrimageSite) {
      return NextResponse.json({ error: "Pilgrimage site not found" }, { status: 404 });
    }

    return NextResponse.json(pilgrimageSite);
  } catch (error) {
    console.error("Error fetching pilgrimage site:", error);
    return NextResponse.json({ error: "Failed to fetch pilgrimage site" }, { status: 500 });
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
    const { name, slug, location, religion, significance, description, imageUrl, order, highlights, bestTime, visitingInfo } = body;

    if (slug) {
      const existingPilgrimageSite = await prisma.pilgrimageSite.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingPilgrimageSite) {
        return NextResponse.json({ error: "A pilgrimage site with this slug already exists" }, { status: 409 });
      }
    }

    const pilgrimageSite = await prisma.pilgrimageSite.update({
      where: { id },
      data: {
        name,
        slug,
        location,
        religion,
        significance,
        description,
        imageUrl,
        order,
        highlights,
        bestTime,
        visitingInfo,
      },
    });

    return NextResponse.json(pilgrimageSite);
  } catch (error) {
    console.error("Error updating pilgrimage site:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update pilgrimage site";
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
    await prisma.pilgrimageSite.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting pilgrimage site:", error);
    return NextResponse.json({ error: "Failed to delete pilgrimage site" }, { status: 500 });
  }
}
