"use client";

import { useEffect, useState } from "react";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (res.ok) {
          setProducts(data);
        }
      } catch (error) {
        console.error("failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async(productId)=>{
    const confirmDelete = window.confirm("Are you sure to delete this?");
    if(!confirmDelete)
        return;

    try{
        const res = await fetch(`/api/products?id=${productId}`,{
            method:"DELETE",
        });

        const data = await res.json();

        if (res.ok && data.success) {
        alert(data.message || "Successfully deleted!");

        fetchProducts();
        } else {
        alert(data.message || "Something went wrong while deleting!");
      }
    }catch(err){
        alert("Unable to reach the server. Please check your internet connection!")
    }
  };

  if (loading) {
    return (
      <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-[#E2EBE2] text-center">
        <p className="text-[#6B8E70] text-sm font-medium animate-pulse"> Loading products...</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white p-6 rounded-xl shadow-sm border border-[#E2EBE2]">
      <h2 className="text-xl font-bold mb-4 text-[#2C3E2E]">Product Stock List</h2>

      {products.length === 0 ? (
        <p className="text-[#6B8E70] text-sm text-center py-6">No products found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#E2EBE2] text-left text-sm text-gray-700">
            
            <thead className="bg-[#F4F7F4] text-xs uppercase text-[#4A6B4E] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-3.5">ID</th>
                <th className="px-6 py-3.5">Item Name</th>
                <th className="px-6 py-3.5">Price (MMK)</th>
                <th className="px-6 py-3.5">Stock</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            
            {/* Table Body */}
            <tbody className="divide-y divide-[#EDF4ED]">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-[#FAFBFB] transition-colors duration-150">
                  <td className="px-6 py-4 font-semibold text-[#6B8E70]">#{product.id}</td>
                  <td className="px-6 py-4 text-black font-medium">{product.name}</td>
                  <td className="px-6 py-4 font-mono text-gray-600">{product.price.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    {/* Stock Status Badge*/}
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${
                        product.stock > 0
                          ? "bg-[#EDF4ED] text-[#3B543E] border border-[#D5E5D5]"
                          : "bg-red-50 text-red-700 border border-red-100"
                      }`}
                    >
                      {product.stock > 0 ? `${product.stock} ` : "Out of Stock"}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => handleDelete(product.id)} // 👈 ပစ္စည်း ID လွှဲပေးလိုက်ခြင်း
                      className="bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 transition-all duration-200 shadow-sm"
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