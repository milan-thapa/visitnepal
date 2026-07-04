import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/api-auth";
import { revalidatePath } from "next/cache";

export async function GET() {
  // Editors and above can read all settings (including sensitive contact info)
  const check = await requireAdmin();
  if (!check.ok) return check.response;

  try {
    const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    return NextResponse.json(settings ?? {});
  } catch {
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  // Only admins can save settings
  const check = await requireAdmin();
  if (!check.ok) return check.response;
  const { userId } = check.result;

  // Validate Content-Type
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const {
    siteName, siteDescription, logoUrl, faviconUrl,
    phone, email, address, socialLinks,
    metaTitle, metaDescription, metaKeywords,
    primaryColor, secondaryColor,
    analyticsId, maintenanceMode, footerLinks,
    heroHeadline, heroSubheadline, heroDescription, heroBackgroundImage,
    footerCopyright, navigationLinks,
  } = body;

  try {
    const settings = await prisma.siteSettings.upsert({
      where: { id: 1 },
      update: {
        siteName:            (siteName as string)          ?? undefined,
        siteDescription:     (siteDescription as string)   ?? null,
        logoUrl:             (logoUrl as string)            ?? null,
        faviconUrl:          (faviconUrl as string)         ?? null,
        phone:               (phone as string)              ?? null,
        email:               (email as string)              ?? null,
        address:             (address as string)            ?? null,
        socialLinks:         (socialLinks as object)        ?? undefined,
        metaTitle:           (metaTitle as string)          ?? null,
        metaDescription:     (metaDescription as string)    ?? null,
        metaKeywords:        (metaKeywords as string)       ?? null,
        primaryColor:        (primaryColor as string)       ?? undefined,
        secondaryColor:      (secondaryColor as string)     ?? undefined,
        heroHeadline:        (heroHeadline as string)       ?? undefined,
        heroSubheadline:     (heroSubheadline as string)    ?? undefined,
        heroDescription:     (heroDescription as string)    ?? null,
        heroBackgroundImage: (heroBackgroundImage as string) || null,
        footerCopyright:     (footerCopyright as string)   || null,
        navigationLinks:     (navigationLinks as object)    ?? undefined,
      },
      create: {
        id:                  1,
        siteName:            (siteName as string)           ?? "Visit Nepal",
        siteDescription:     (siteDescription as string)    ?? null,
        logoUrl:             (logoUrl as string)             ?? null,
        faviconUrl:          (faviconUrl as string)          ?? null,
        phone:               (phone as string)               ?? null,
        email:               (email as string)               ?? null,
        address:             (address as string)             ?? null,
        socialLinks:         (socialLinks as object)         ?? null,
        metaTitle:           (metaTitle as string)           ?? null,
        metaDescription:     (metaDescription as string)     ?? null,
        metaKeywords:        (metaKeywords as string)        ?? null,
        primaryColor:        (primaryColor as string)        ?? "#000000",
        secondaryColor:      (secondaryColor as string)      ?? "#3B82F6",
        analyticsId:         (analyticsId as string)         ?? null,
        maintenanceMode:     (maintenanceMode as boolean)    ?? false,
        heroHeadline:        (heroHeadline as string)        ?? "Discover",
        heroSubheadline:     (heroSubheadline as string)     ?? "Nepal",
        heroDescription:     (heroDescription as string)     ?? null,
        heroBackgroundImage: (heroBackgroundImage as string) ?? null,
        footerLinks:         (footerLinks as object)         ?? null,
        footerCopyright:     (footerCopyright as string)     ?? null,
        navigationLinks:     (navigationLinks as object)     ?? [],
      },
    });

    try {
      await prisma.auditLog.create({
        data: {
          userId,
          action: "UPDATE",
          entityType: "SiteSettings",
          entityId: "1",
          diff: {
            siteName: String(siteName ?? ""),
            logoUrl: String(logoUrl ?? ""),
            faviconUrl: String(faviconUrl ?? ""),
          },
        },
      });
    } catch (auditErr) {
      console.error("Audit log failed (non-fatal):", auditErr);
    }

    // Revalidate cache for pages that use settings
    revalidatePath("/");
    revalidatePath("/layout");

    return NextResponse.json(settings);
  } catch (err) {
    console.error("Settings save error:", err);
    return NextResponse.json({ error: "Failed to save settings" }, { status: 500 });
  }
}
