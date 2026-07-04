import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const siteSettings = await prisma.siteSettings.findUnique({
    where: { id: 1 },
    select: { logoUrl: true, siteName: true },
  });

  return (
    <AdminLayoutClient
      session={session}
      logoUrl={siteSettings?.logoUrl ?? undefined}
      siteName={siteSettings?.siteName ?? undefined}
    >
      {children}
    </AdminLayoutClient>
  );
}
