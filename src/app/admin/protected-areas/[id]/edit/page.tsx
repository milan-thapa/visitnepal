import ProtectedAreaForm from "@/app/admin/protected-areas/ProtectedAreaForm";

export default async function EditProtectedAreaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProtectedAreaForm protectedAreaId={id} />;
}
