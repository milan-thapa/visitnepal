import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, ADMIN_ROLES } from "@/lib/api-auth";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const check = await requireRole(ADMIN_ROLES);
  if (!check.ok) return check.response;
  const { userId } = check.result;

  const { id } = await params;
  try {
    await prisma.page.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "Page", entityId: id },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return new Response(null, {
      status: 303,
      headers: { Location: "/admin/pages" },
    });
  } catch (error) {
    console.error("Error deleting page:", error);
    return NextResponse.json({ error: "Failed to delete page" }, { status: 500 });
  }
}
