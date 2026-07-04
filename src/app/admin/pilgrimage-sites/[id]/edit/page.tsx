import PilgrimageSiteForm from "@/app/admin/pilgrimage-sites/PilgrimageSiteForm";

export default async function EditPilgrimageSitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PilgrimageSiteForm pilgrimageSiteId={id} />;
}
