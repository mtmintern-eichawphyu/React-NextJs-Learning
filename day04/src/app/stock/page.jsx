import { getProducts } from "@/services/product.service";
import UsageForm from "@/components/products/UsageForm";

export default async function UsagePage() {
  const products = await getProducts();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Record Product Usage</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <UsageForm key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
