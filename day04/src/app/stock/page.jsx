import { getUsageLogs } from "@/services/product.service";
import Link from "next/link";
import UsageList from "./../../components/products/UsageList";

export default async function UsagePage() {
  const logs = await getUsageLogs();

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-[#2C3E2E]">Usage History</h1>
        <Link
          href="/usage/add"
          className="bg-[#4A6B4E] text-white px-5 py-2 rounded font-semibold hover:bg-[#3B543E]"
        >
          + Add Usage
        </Link>
      </div>
      <UsageList logs={logs} />
    </main>
  );
}
