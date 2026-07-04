import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limit"

const RATE_LIMIT_CONFIG = {
  prefix: "search",
  limit: 30,
  windowSeconds: 60,
}

export async function GET(request: NextRequest) {
  try {
    const identifier = getClientIdentifier(request.headers)

    const allowed = await checkRateLimit(identifier, RATE_LIMIT_CONFIG)
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get("q")?.trim() ?? ""
    const type = searchParams.get("type") ?? "all" // all | destinations | activities | stories | events
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "20", 10), 50)
    const offset = Math.max(parseInt(searchParams.get("offset") ?? "0", 10), 0)

    if (!query || query.length < 2) {
      return NextResponse.json(
        { error: "Search query must be at least 2 characters" },
        { status: 400 }
      )
    }

    // Sanitise query — strip characters that could cause issues
    const safeQuery = query.replace(/[%_\\]/g, "\\$&").slice(0, 100)

    const [destinations, activities, stories, events] = await Promise.all([
      // ── Destinations ──────────────────────────────────────────────────────
      type === "all" || type === "destinations"
        ? prisma.destination.findMany({
            where: {
              status: "PUBLISHED",
              OR: [
                { title: { contains: safeQuery, mode: "insensitive" } },
                { shortDesc: { contains: safeQuery, mode: "insensitive" } },
              ],
            },
            select: {
              id: true,
              slug: true,
              title: true,
              shortDesc: true,
              coverImageUrl: true,
              region: true,
              altitude: true,
            },
            take: limit,
            skip: offset,
          })
        : Promise.resolve([]),

      // ── Activities — only search the `title` string field (description is Json) ──
      type === "all" || type === "activities"
        ? prisma.activity.findMany({
            where: {
              status: "PUBLISHED",
              title: { contains: safeQuery, mode: "insensitive" },
            },
            select: {
              id: true,
              slug: true,
              title: true,
              coverImageUrl: true,
              difficulty: true,
              durationDays: true,
              priceMin: true,
              priceMax: true,
            },
            take: limit,
            skip: offset,
          })
        : Promise.resolve([]),

      // ── Stories ───────────────────────────────────────────────────────────
      type === "all" || type === "stories"
        ? prisma.story.findMany({
            where: {
              status: "PUBLISHED",
              OR: [
                { title: { contains: safeQuery, mode: "insensitive" } },
                { excerpt: { contains: safeQuery, mode: "insensitive" } },
              ],
            },
            select: {
              id: true,
              slug: true,
              title: true,
              excerpt: true,
              coverImage: true,
              category: true,
              publishAt: true,
            },
            take: limit,
            skip: offset,
          })
        : Promise.resolve([]),

      // ── Events ────────────────────────────────────────────────────────────
      type === "all" || type === "events"
        ? prisma.event.findMany({
            where: {
              OR: [
                { title: { contains: safeQuery, mode: "insensitive" } },
                { description: { contains: safeQuery, mode: "insensitive" } },
                { category: { contains: safeQuery, mode: "insensitive" } },
              ],
            },
            select: {
              id: true,
              title: true,
              description: true,
              category: true,
              startDate: true,
              endDate: true,
            },
            take: limit,
            skip: offset,
          })
        : Promise.resolve([]),
    ])

    return NextResponse.json({
      destinations,
      activities,
      stories,
      events,
      total: destinations.length + activities.length + stories.length + events.length,
      query: safeQuery,
    })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}
