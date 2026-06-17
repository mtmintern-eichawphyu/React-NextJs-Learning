import ProductForm from "@/components/products/ProductForm";
import { getProductById } from "@/services/product.service";

export default async function EditPage({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Edit Product</h1>
      <ProductForm product={product} />
    </main>
  );
}
