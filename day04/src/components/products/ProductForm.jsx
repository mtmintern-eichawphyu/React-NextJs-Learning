"use client";
import { useState } from "react";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: parseInt(price),
          stock: parseInt(stock),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Successfully added new product");
        setName("");
        setPrice("");
        setStock("");
      } else {
        setMessage(`Error: ${data.message}`);
      }
    } catch (error) {
      setMessage("Server Connection Lost!");
    }
  };

  return (
    
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-[#E2EBE2]">
      <h2 className="text-xl font-bold mb-4 text-[#2C3E2E]">Add New Product</h2>

      {message && (
        <p
          className={`mb-4 text-sm font-semibold p-2.5 rounded-lg text-center ${
            message.startsWith("Error") || message.startsWith("Server")
              ? "bg-red-50 text-red-600"
              : "bg-[#EDF4ED] text-[#3B543E]" 
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Item Input */}
        <div>
          <label className="block text-sm font-semibold text-[#4A6B4E]">Item Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-lg border-[#C6D4C6] shadow-sm focus:border-[#4A6B4E] focus:ring-[#4A6B4E] p-2.5 border text-black bg-[#FAFBFB] outline-none transition"
            placeholder="e.g. Premium Matcha Powder"
            required
          />
        </div>

        {/* Price Input */}
        <div>
          <label className="block text-sm font-semibold text-[#4A6B4E]">Price (MMK)</label>
          <input
            type="number"
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 block w-full rounded-lg border-[#C6D4C6] shadow-sm focus:border-[#4A6B4E] focus:ring-[#4A6B4E] p-2.5 border text-black bg-[#FAFBFB] outline-none transition"
            placeholder="0"
            required
          />
        </div>

        {/* Stock Input */}
        <div>
          <label className="block text-sm font-semibold text-[#4A6B4E]">Stock</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="mt-1 block w-full rounded-lg border-[#C6D4C6] shadow-sm focus:border-[#4A6B4E] focus:ring-[#4A6B4E] p-2.5 border text-black bg-[#FAFBFB] outline-none transition"
            placeholder="0"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#4A6B4E] text-white py-2.5 px-4 rounded-lg hover:bg-[#3B543E] active:bg-[#2C3E2E] transition duration-200 font-semibold shadow-sm shadow-[#4A6B4E]/20"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}