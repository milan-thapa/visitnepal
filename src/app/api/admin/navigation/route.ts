import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  try {
    const navItems = await prisma.navigationItem.findMany({
      orderBy: { order: "asc" },
      include: {
        children: {
          orderBy: { order: "asc" },
        },
      },
    });
    return NextResponse.json(navItems);
  } catch (error) {
    console.error("Error fetching navigation items:", error);
    return NextResponse.json({ error: "Failed to fetch navigation items" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  try {
    const body = await request.json();
    const { label, href, order, parentId } = body;

    if (!label || !href) {
      return NextResponse.json({ error: "Label and href are required" }, { status: 400 });
    }

    const navItem = await prisma.navigationItem.create({
      data: {
        label,
        href,
        order: order || 0,
        parentId: parentId || null,
      },
    });

    return NextResponse.json(navItem, { status: 201 });
  } catch (error) {
    console.error("Error creating navigation item:", error);
    return NextResponse.json({ error: "Failed to create navigation item" }, { status: 500 });
  }
}
