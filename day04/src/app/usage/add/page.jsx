import { getProductsForUsage } from "@/services/product.service";
import UsageForm from "@/components/products/UsageForm";

export default async function AddUsagePage() {
  const products = await getProductsForUsage();

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-[#2C3E2E]">
        Add Product Usage
      </h1>

      <div className="grid gap-4">
        {products.map((product) => (
          <UsageForm key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
