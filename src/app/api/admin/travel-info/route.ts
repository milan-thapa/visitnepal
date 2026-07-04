import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const items = await prisma.travelInfo.findMany({
      orderBy: [{ category: "asc" }, { order: "asc" }],
    });
    return NextResponse.json(items);
  } catch {
    return NextResponse.json({ error: "Failed to fetch travel info" }, { status: 500 });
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
    const { title, slug, category, subcategory, content, status, order } = body;

    if (!title || !slug || !category) {
      return NextResponse.json(
        { error: "Title, slug, and category are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.travelInfo.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "Travel info with this slug already exists" },
        { status: 400 }
      );
    }

    const contentJson =
      content == null
        ? {}
        : typeof content === "string"
        ? { text: content }
        : content;

    const travelInfo = await prisma.travelInfo.create({
      data: {
        title,
        slug,
        category,
        subcategory: subcategory || "",
        content: contentJson,
        status: status || "DRAFT",
        order: Number(order) || 0,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "CREATE",
          entityType: "TravelInfo",
          entityId: travelInfo.id,
          diff: { title, slug, status },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(travelInfo);
  } catch (error) {
    console.error("Error creating travel info:", error);
    return NextResponse.json({ error: "Failed to create travel info" }, { status: 500 });
  }
}
