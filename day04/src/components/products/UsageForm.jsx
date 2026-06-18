"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function UsageForm({ product }) {
  console.log("Product Data from Database:", product);
  const router = useRouter();
  const [quantity, setQuantity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentStock, setCurrentStock] = useState(
    product?.last_stock_after_usage ?? product?.stock ?? 0,
  );

  const usageAmount = parseInt(quantity) || 0;
  const stockAfterUsage = currentStock - usageAmount;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isNaN(usageAmount) || usageAmount <= 0) {
      alert("Please enter a valid quantity!");
      return;
    }

    if (usageAmount > currentStock) {
      alert("Insufficient stock!");
      return;
    }

    setIsLoading(true);
    try {
      await api.recordUsage(product.id, usageAmount, stockAfterUsage);
      setCurrentStock(stockAfterUsage);
      router.refresh();
      alert("Usage recorded successfully!");
      setQuantity("");
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Error: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 border border-[#E2EBE2] rounded-lg bg-white shadow-sm text-sm">
      <div className="mb-2 font-bold text-[#2C3E2E]">
        {product?.name || "Unknown Product"}
      </div>
      <div className="flex flex-col gap-1 mb-4">
        <div className="text-xs text-[#6B8E70]">
          Current Stock:{" "}
          <span className="font-bold text-gray-700">{stockAfterUsage}</span>
        </div>
        {quantity > 0 && usageAmount <= currentStock && (
          <div className="text-xs font-bold text-[#4A6B4E]">
            Stock After Usage: {stockAfterUsage}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder="Quantity Used"
          className="p-2 border border-[#E2EBE2] rounded focus:ring-2 focus:ring-[#4A6B4E]"
          required
          min="1"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-[#4A6B4E] hover:bg-[#3B543E] text-white py-2 rounded font-semibold"
        >
          {isLoading ? "Recording..." : "Confirm Usage"}
        </button>
      </form>
    </div>
  );
}
