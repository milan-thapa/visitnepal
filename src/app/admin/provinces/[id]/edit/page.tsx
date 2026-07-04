import ProvinceForm from "@/app/admin/provinces/ProvinceForm";

export default async function EditProvincePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProvinceForm provinceId={id} />;
}
