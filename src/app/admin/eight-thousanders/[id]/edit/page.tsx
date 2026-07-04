import EightThousanderForm from "@/app/admin/eight-thousanders/EightThousanderForm";

export default async function EditEightThousanderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <EightThousanderForm eightThousanderId={id} />;
}
