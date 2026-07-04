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
    const province = await prisma.province.findUnique({
      where: { id },
    });

    if (!province) {
      return NextResponse.json({ error: "Province not found" }, { status: 404 });
    }

    return NextResponse.json(province);
  } catch (error) {
    console.error("Error fetching province:", error);
    return NextResponse.json({ error: "Failed to fetch province" }, { status: 500 });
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
    const { name, slug, capital, area, population, description, imageUrl, districts, highlights, attractions, order } = body;


    // Check if slug already exists (excluding current record)
    if (slug) {
      const existingProvince = await prisma.province.findFirst({
        where: {
          slug,
          NOT: { id },
        },
      });

      if (existingProvince) {
        return NextResponse.json({ error: "A province with this slug already exists" }, { status: 409 });
      }
    }

    const province = await prisma.province.update({
      where: { id },
      data: {
        name,
        slug,
        capital,
        area,
        population,
        description,
        imageUrl,
        districts,
        highlights,
        attractions,
        order,
      },
    });


    // Update corresponding PlacesToGoItem if imageUrl changed
    if (imageUrl) {
      try {
        // Find all province-related categories
        const provinceCategories = await prisma.placesToGoCategory.findMany({
          where: { slug: { startsWith: 'province' } },
          select: { id: true }
        });
        
        
        const categoryIds = provinceCategories.map(c => c.id);
        
        if (categoryIds.length > 0) {
          // Get all items in these categories for debugging
          const allItems = await prisma.placesToGoItem.findMany({
            where: { categoryId: { in: categoryIds } },
            select: { id: true, name: true, linkUrl: true, imageUrl: true }
          });
          
          // Try to match by name first
          let updateResult = await prisma.placesToGoItem.updateMany({
            where: {
              categoryId: { in: categoryIds },
              name: province.name
            },
            data: { imageUrl }
          });
          
          
          // If no items matched by name, try matching by linkUrl
          if (updateResult.count === 0) {
            const expectedLinkUrl = `/provinces/${province.slug}`;
            updateResult = await prisma.placesToGoItem.updateMany({
              where: {
                categoryId: { in: categoryIds },
                linkUrl: expectedLinkUrl
              },
              data: { imageUrl }
            });
          }
        }
      } catch (error) {
        console.error("Error syncing image to places-to-go items:", error);
        // Don't fail the main operation if sync fails
      }
    }

    return NextResponse.json(province);
  } catch (error) {
    console.error("Error updating province:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update province";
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
    await prisma.province.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting province:", error);
    return NextResponse.json({ error: "Failed to delete province" }, { status: 500 });
  }
}
