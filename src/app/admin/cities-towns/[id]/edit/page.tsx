import CityForm from "@/app/admin/cities-towns/CityForm";

export default async function EditCityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CityForm cityId={id} />;
}
