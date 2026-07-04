import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const stories = await prisma.story.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(stories);
  } catch (error) {
    console.error("Error fetching stories:", error);
    return NextResponse.json({ error: "Failed to fetch stories" }, { status: 500 });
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
    const { title, slug, excerpt, content, category, coverImage, status, publishAt } = body;

    if (!title || !slug || !excerpt || !coverImage) {
      return NextResponse.json(
        { error: "Title, slug, excerpt, and cover image are required" },
        { status: 400 }
      );
    }

    const existing = await prisma.story.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: "A story with this slug already exists" }, { status: 400 });
    }

    const story = await prisma.story.create({
      data: {
        title,
        slug,
        excerpt,
        content: content
          ? typeof content === "string" ? { html: content } : content
          : {},
        category: category || "General",
        coverImage,
        status: status || "DRAFT",
        publishAt: publishAt ? new Date(publishAt) : null,
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "CREATE",
          entityType: "Story",
          entityId: story.id,
          diff: { title, slug, status },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    return NextResponse.json(story);
  } catch (error) {
    console.error("Error creating story:", error);
    return NextResponse.json({ error: "Failed to create story" }, { status: 500 });
  }
}
