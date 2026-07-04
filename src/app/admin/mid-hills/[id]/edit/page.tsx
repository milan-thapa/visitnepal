import MidHillForm from "@/app/admin/mid-hills/MidHillForm";

export default async function EditMidHillPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MidHillForm midHillId={id} />;
}
