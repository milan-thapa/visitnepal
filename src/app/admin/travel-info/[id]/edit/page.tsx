import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { auth } from "@/lib/auth";
import TravelInfoForm from "@/components/admin/TravelInfoForm";

export default async function EditTravelInfoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session?.user?.email) {
    redirect("/login");
  }

  const { id } = await params;
  const travelInfo = await prisma.travelInfo.findUnique({
    where: { id },
  });

  if (!travelInfo) {
    notFound();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Edit Travel Information</h1>
      <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8">
        Edit: {travelInfo.title}
      </p>
      <TravelInfoForm 
        initialData={{
          id: travelInfo.id,
          title: travelInfo.title,
          slug: travelInfo.slug,
          category: travelInfo.category,
          subcategory: travelInfo.subcategory,
          content: travelInfo.content,
          status: travelInfo.status,
          order: travelInfo.order,
        }}
      />
    </div>
  );
}
