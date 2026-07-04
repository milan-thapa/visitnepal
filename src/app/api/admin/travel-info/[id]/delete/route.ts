import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole, ADMIN_ROLES } from "@/lib/api-auth";

type Params = { params: Promise<{ id: string }> };

export async function POST(_req: Request, { params }: Params) {
  const check = await requireRole(ADMIN_ROLES);
  if (!check.ok) return check.response;
  const { userId } = check.result;

  const { id } = await params;
  try {
    await prisma.travelInfo.delete({ where: { id } });

    try {
      await prisma.auditLog.create({
        data: { userId, action: "DELETE", entityType: "TravelInfo", entityId: id },
      });
    } catch (auditErr) { console.error("Audit log failed (non-fatal):", auditErr); }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete travel info" }, { status: 500 });
  }
}
