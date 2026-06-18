// src/components/products/UsageTable.jsx
"use client";
import { useRouter } from "next/navigation";

export default function UsageList({ logs }) {
  const router = useRouter();
  const data = logs || [];

  const handleDelete = async (id, productId, quantityUsed) => {
    if (confirm("Are you sure you want to delete this record?")) {
      const response = await fetch(`/api/usage/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: quantityUsed }),
      });

      if (response.ok) {
        router.refresh();
      } else {
        alert("Failed to delete record!");
      }
    }
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow border border-[#E2EBE2]">
      <table className="w-full text-sm text-left">
        <thead className="text-[#6B8E70] uppercase bg-[#F9FAFB] border-b">
          <tr>
            <th className="px-6 py-3">Date</th>
            <th className="px-6 py-3">Product</th>
            <th className="px-6 py-3">Usage</th>
            <th className="px-6 py-3">Remaining Stock</th>
            <th className="px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.length > 0 ? (
            data.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  {new Date(log.created_at).toLocaleString()}
                </td>
                <td className="px-6 py-4 font-medium text-[#2C3E2E]">
                  {log.product_name}
                </td>
                <td className="px-6 py-4 text-red-600">-{log.quantity_used}</td>
                <td className="px-6 py-4 font-bold">{log.stock_after_usage}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() =>
                      handleDelete(log.id, log.product_id, log.quantity_used)
                    }
                    className="text-red-500 hover:text-red-700 font-bold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="4"
                className="px-6 py-10 text-center text-gray-500 italic"
              >
                No usage records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
