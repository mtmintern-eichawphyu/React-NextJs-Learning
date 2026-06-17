"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import UsageForm from "@/components/products/UsageForm";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const data = await api.getProducts();
        if (isMounted) setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-[#E2EBE2]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-[#2C3E2E]">Product Stock List</h2>

        <Link
          href="/products/add"
          className="bg-[#4A6B4E] hover:bg-[#3B543E] text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm"
        >
          + Add New Product
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="text-[#6B8E70] text-sm text-center py-6">
          No products found.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E2EBE2] text-left text-sm text-gray-700">
            <thead className="bg-[#F4F7F4] text-xs uppercase text-[#4A6B4E] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-3.5">ID</th>
                <th className="px-6 py-3.5">Item Name</th>
                <th className="px-6 py-3.5">Price (MMK)</th>
                <th className="px-6 py-3.5">Quantity</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF4ED]">
              {products.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-[#FAFBFB] transition-colors duration-150"
                >
                  <td className="px-6 py-4 font-semibold text-[#6B8E70]">
                    #{product.id}
                  </td>
                  <td className="px-6 py-4 text-black font-medium">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 font-mono text-gray-600">
                    {product.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${product.stock > 0 ? "bg-[#EDF4ED] text-[#3B543E] border border-[#D5E5D5]" : "bg-red-50 text-red-700 border border-red-100"}`}
                    >
                      {product.stock > 0 ? `${product.stock} ` : "Out of Stock"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap space-x-2">
                    <Link
                      href={`/products/${product.id}/edit`}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-1.5 rounded-lg text-xs font-semibold border border-blue-200 transition-all duration-200"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 transition-all duration-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
