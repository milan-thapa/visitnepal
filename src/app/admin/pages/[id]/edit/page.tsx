import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import PageForm from "@/components/admin/PageForm";

export default async function EditPagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/login");
  }

  const { id } = await params;
  const page = await prisma.page.findUnique({
    where: { id },
  });

  if (!page) {
    notFound();
  }

  return (
    <PageForm 
      initialData={{
        id: page.id,
        title: page.title,
        slug: page.slug,
        status: page.status,
        imageUrl: page.imageUrl ?? undefined,
        blocks: page.blocks,
      }}
    />
  );
}
