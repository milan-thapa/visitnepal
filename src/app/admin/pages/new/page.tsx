import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import PageForm from "@/components/admin/PageForm";

export default async function NewPagePage() {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/login");
  }

  return <PageForm />;
}
