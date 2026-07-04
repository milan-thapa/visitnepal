import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const pages = await prisma.page.findMany({ orderBy: { updatedAt: "desc" } });
    return NextResponse.json(pages);
  } catch {
    return NextResponse.json({ error: "Failed to fetch pages" }, { status: 500 });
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
    const { title, slug, status, blocks } = body;

    if (!title || !slug) {
      return NextResponse.json({ error: "Title and slug are required" }, { status: 400 });
    }

    const existing = await prisma.page.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "A page with this slug already exists" }, { status: 400 });
    }

    const page = await prisma.page.create({
      data: {
        title,
        slug,
        status: status || "DRAFT",
        blocks: Array.isArray(blocks) ? blocks : [],
      },
    });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "CREATE", entityType: "Page", entityId: page.id, diff: { title, slug } },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return NextResponse.json(page);
  } catch (error) {
    console.error("Error creating page:", error);
    return NextResponse.json({ error: "Failed to create page" }, { status: 500 });
  }
}
