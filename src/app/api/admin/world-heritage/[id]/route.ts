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
    const worldHeritage = await prisma.worldHeritageSite.findUnique({
      where: { id },
    });

    if (!worldHeritage) {
      return NextResponse.json({ error: "World heritage site not found" }, { status: 404 });
    }

    return NextResponse.json(worldHeritage);
  } catch (error) {
    console.error("Error fetching world heritage site:", error);
    return NextResponse.json({ error: "Failed to fetch world heritage site" }, { status: 500 });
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
    const { name, slug, location, year, type, description, imageUrl, order, highlights, visitingInfo, nearbyAttractions } = body;

    if (slug) {
      const existingWorldHeritage = await prisma.worldHeritageSite.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingWorldHeritage) {
        return NextResponse.json({ error: "A world heritage site with this slug already exists" }, { status: 409 });
      }
    }

    const worldHeritage = await prisma.worldHeritageSite.update({
      where: { id },
      data: {
        name,
        slug,
        location,
        year: parseInt(year) || 0,
        type,
        description,
        imageUrl,
        order,
        highlights,
        visitingInfo,
        nearbyAttractions,
      },
    });

    return NextResponse.json(worldHeritage);
  } catch (error) {
    console.error("Error updating world heritage site:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update world heritage site";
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
    await prisma.worldHeritageSite.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting world heritage site:", error);
    return NextResponse.json({ error: "Failed to delete world heritage site" }, { status: 500 });
  }
}
