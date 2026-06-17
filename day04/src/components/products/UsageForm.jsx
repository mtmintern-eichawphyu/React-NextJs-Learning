import { getProducts } from "@/services/product.service";
import UsageForm from "@/components/products/UsageForm";

export default async function UsagePage() {
  const products = await getProducts();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-[#2C3E2E]">
        Record Product Usage
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <UsageForm key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
