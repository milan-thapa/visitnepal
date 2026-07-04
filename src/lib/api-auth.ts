/**
 * Shared API authentication helper.
 *
 * Single-admin system — every protected API route just calls requireAdmin().
 * Returns the session on success or a 401 JSON response on failure.
 */

import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { Session } from "next-auth"

export interface AdminAuthResult {
  session: Session
  userId: string
}

// Compatibility exports for existing API routes
export const ADMIN_ROLES: string[] = ['SUPER_ADMIN', 'ADMIN'];
export const EDITOR_ROLES: string[] = ['SUPER_ADMIN', 'ADMIN', 'EDITOR'];

/**
 * Verifies the request has a valid admin session.
 * Returns { ok: true, result } or a 401 NextResponse.
 */
export async function requireAdmin(): Promise<
  { ok: true; result: AdminAuthResult } | { ok: false; response: NextResponse }
> {
  const session = await auth()

  if (!session?.user?.email) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    }
  }

  return {
    ok: true,
    result: {
      session,
      userId: session.user.id,
    },
  }
}

// Compatibility function - alias for requireAdmin
export async function requireAuth() {
  return requireAdmin();
}

// Compatibility function - no-op since single admin system
export async function requireRole(_roles: string[]) {
  return requireAdmin();
}
