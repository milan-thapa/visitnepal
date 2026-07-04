import CategoryForm from "../../CategoryForm";

type Props = { params: Promise<{ id: string }> };

export default async function EditCategoryPage({ params }: Props) {
  const { id } = await params;
  return <CategoryForm categoryId={id} />;
}
