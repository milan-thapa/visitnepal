import ItemForm from "@/app/admin/places-to-go/ItemForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditItemPage({ params }: Props) {
  const { id } = await params;
  return <ItemForm itemId={id} />;
}
