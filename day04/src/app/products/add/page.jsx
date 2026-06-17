import ProductForm from "@/components/products/ProductForm";

export default function AddProductPage() {
  return (
    <main className="p-8">
      <h1 className="text-xl font-bold mb-4">Add New Product</h1>
      <ProductForm />
    </main>
  );
}
