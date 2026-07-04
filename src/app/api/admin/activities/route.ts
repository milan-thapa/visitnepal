import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const activities = await prisma.activity.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        difficulty: true,
        durationDays: true,
        priceMin: true,
        priceMax: true,
        status: true,
        coverImageUrl: true,
        updatedAt: true,
        createdAt: true,
      },
    });
    return NextResponse.json(activities);
  } catch (error) {
    console.error("Error fetching activities:", error);
    return NextResponse.json({ error: "Failed to fetch activities" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;
  const { userId } = check.result;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const {
      title, slug, description, difficulty, durationDays,
      priceMin, priceMax, coverImageUrl, status,
    } = body;

    if (!title || !slug || !coverImageUrl) {
      return NextResponse.json(
        { error: "Title, slug, and cover image are required" },
        { status: 400 }
      );
    }

    // Validate priceMin <= priceMax when both provided
    if (priceMin && priceMax && parseInt(priceMin) > parseInt(priceMax)) {
      return NextResponse.json(
        { error: "Minimum price cannot be greater than maximum price" },
        { status: 400 }
      );
    }

    const existing = await prisma.activity.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "An activity with this slug already exists" }, { status: 400 });
    }

    const activity = await prisma.activity.create({
      data: {
        title,
        slug,
        description: description
          ? typeof description === "string" ? { html: description } : description
          : {},
        difficulty: difficulty || null,
        durationDays: durationDays ? parseInt(durationDays) : null,
        priceMin: priceMin ? parseInt(priceMin) : null,
        priceMax: priceMax ? parseInt(priceMax) : null,
        coverImageUrl,
        status: status || "DRAFT",
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "CREATE",
          entityType: "Activity",
          entityId: activity.id,
          diff: { title, slug, status },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(activity);
  } catch (error) {
    console.error("Error creating activity:", error);
    return NextResponse.json({ error: "Failed to create activity" }, { status: 500 });
  }
}
