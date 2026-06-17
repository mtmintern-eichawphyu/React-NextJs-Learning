import ProductList from "@/components/products/ProductList";

export default async function PurchasePage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Purchase Products</h1>

      <ProductList />
    </main>
  );
}
