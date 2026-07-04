import WorldHeritageForm from "@/app/admin/world-heritage/WorldHeritageForm";

export default async function EditWorldHeritagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <WorldHeritageForm worldHeritageId={id} />;
}
