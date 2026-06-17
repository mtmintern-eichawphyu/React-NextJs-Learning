"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "@/lib/validations/product";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function ProductForm({ product }) {
  console.log("Product data received in Form:", product);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productSchema),
    values: product,
  });

  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      if (product) {
        await api.updateProduct(product.id, data); // Edit
        alert("Updated successfully!");
      } else {
        await api.createProduct(data); // Create
        alert("Successfully added!");
        reset();
      }
      router.push("/");
      router.refresh();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 max-w-lg mx-auto space-y-5"
    >
      <h2 className="text-2xl font-bold text-[#2C3E2E] mb-2">
        {product ? "Edit Product" : "Add New Product"}
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Item Name
        </label>
        <input
          {...register("name")}
          placeholder="e.g. Coffee Beans"
          className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-[#4A6B4E] outline-none"
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Price
          </label>
          <input
            {...register("price", { valueAsNumber: true })}
            type="number"
            className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-[#4A6B4E] outline-none"
          />
          {errors.price && (
            <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Stock
          </label>
          <input
            {...register("stock", { valueAsNumber: true })}
            type="number"
            className="w-full border border-gray-200 rounded-lg p-3 focus:ring-2 focus:ring-[#4A6B4E] outline-none"
          />
          {errors.stock && (
            <p className="text-red-500 text-xs mt-1">{errors.stock.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-[#4A6B4E] hover:bg-[#3B543E] text-white font-bold py-3 rounded-lg transition-all shadow-md mt-4"
      >
        {isSubmitting ? "Saving..." : "Save"}
      </button>
    </form>
  );
}
