import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"

/**
 * GET /api/settings
 *
 * Public endpoint — returns only the fields needed by the public site
 * (hero, footer, nav, social links, site name/logo).
 * Sensitive fields (email, phone, address, analyticsId) are excluded.
 *
 * The admin settings page uses GET /api/admin/settings (authenticated).
 */
export async function GET() {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: 1 },
      select: {
        siteName: true,
        logoUrl: true,
        heroHeadline: true,
        heroSubheadline: true,
        heroBackgroundImage: true,
        heroDescription: true,
        footerLinks: true,
        footerCopyright: true,
        navigationLinks: true,
        socialLinks: true,
        primaryColor: true,
        secondaryColor: true,
        maintenanceMode: true,
      },
    })
    return NextResponse.json(settings ?? {})
  } catch {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
  }
}
