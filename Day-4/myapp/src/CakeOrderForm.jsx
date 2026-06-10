import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const customerSchema = z.object({
  customerName: z.string().min(2, "Customer name must be at least 2 characters"),
  phone: z.string().regex(/^[0-9]+$/, "Phone number must contain only digits").min(11, "Phone number must be at least 11 digits"),
  address: z.string().min(3, "Address must be at least 5 characters"),
  note: z.string().optional()
});

export function OrderForm({ orders, setOrders, quantities, setQuantities, cakeMenu }) {
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { 
    register, 
    handleSubmit, 
    reset, 
    setValue, 
    formState: { errors } } = useForm({
    resolver: zodResolver(customerSchema),
    mode: "onChange"
  });

  const filteredOrders = orders.filter((order) =>
    order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const onOrderSubmit = (customerData) => {
    const selectedItems = cakeMenu.map(cake => ({
      id: cake.id,
      name: cake.name,
      price: cake.price,
      quantity: quantities[cake.id] || 0
    })).filter(item => item.quantity > 0);

    if (selectedItems.length === 0) {
      alert("⚠️ Please go to 'Cake Menu' tab and select at least one cake first!");
      return;
    }

    const totalQty = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

   const finalOrder = {
  ...customerData,
  items: selectedItems,
  totalQty,
  totalPrice,
};
    if (editingId) {
      setOrders(orders.map((o) => o.id === editingId ? { ...o, ...finalOrder } : o));
      setEditingId(null);
    } else {
      setOrders([...orders, { ...finalOrder, id: crypto.randomUUID() }]);
    }
    reset();
    setQuantities({ c1: 0, c2: 0, c3: 0, c4: 0 });
    alert("🎉 Order Placed Successfully!");
  };

  const startEdit = (order) => {
    setEditingId(order.id);
    setValue("customerName", order.customerName);
    setValue("phone", order.phone);
    setValue("address", order.address);
    setValue("note", order.note || "");
    
    const newQtys = { c1: 0, c2: 0, c3: 0, c4: 0 };
    order.items.forEach(item => { newQtys[item.id] = item.quantity; });
    setQuantities(newQtys);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto text-gray-900">
      
      {/* Left Form */}
      <div className="w-full lg:w-1/3">
        <div className="bg-amber-50/90 p-6 rounded-2xl shadow-lg border border-amber-900/20">
          <form onSubmit={handleSubmit(onOrderSubmit)} className="space-y-4">
            <h2 className="text-xl font-bold text-amber-900 mb-2">👤 Customer Data</h2>
            <div>
              <label className="block font-semibold text-amber-900 text-sm mb-1">Customer Name</label>
              <input type="text" {...register("customerName")} className="w-full p-2.5 rounded-lg border border-amber-800 outline-none" placeholder="Enter name..." />
              {errors.customerName && <p className="text-red-500 text-xs mt-1">⚠️ {errors.customerName.message}</p>}
            </div>
            <div>
              <label className="block font-semibold text-amber-900 text-sm mb-1">Phone Number</label>
              <input type="text" {...register("phone")} className="w-full p-2.5 rounded-lg border border-amber-800 outline-none" placeholder="Enter phone..." />
              {errors.phone && <p className="text-red-500 text-xs mt-1">⚠️ {errors.phone.message}</p>}
            </div>
            <div>
              <label className="block font-semibold text-amber-900 text-sm mb-1">Delivery Address</label>
              <textarea rows="2" {...register("address")} className="w-full p-2.5 rounded-lg border border-amber-800 outline-none" placeholder="Enter address..." />
              {errors.address && <p className="text-red-500 text-xs mt-1">⚠️ {errors.address.message}</p>}
            </div>
            <div>
              <label className="block font-semibold text-amber-900 text-sm mb-1">Note (Optional)</label>
              <input type="text" {...register("note")} className="w-full p-2.5 rounded-lg border border-amber-800 outline-none" placeholder="Any special requests?..." />
            </div>
            <button type="submit" className="w-full py-3 bg-amber-900 hover:bg-amber-800 text-white font-black rounded-lg transition-all shadow-md active:scale-95">
              {editingId ? "💾 Save Changes" : "🛍️ Place Order"}
            </button>
          </form>
        </div>
      </div>

      {/* 🟢 Right Order List Table */}
      <div className="w-full lg:w-2/3 bg-white rounded-xl shadow-lg overflow-hidden border border-amber-700/20">
        <div className="p-4 border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-amber-900">📋 Active Order List Table ({orders.length})</h3>
          <input type="text" placeholder="🔍 Search customer or cake..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="px-4 py-1.5 border border-amber-700 rounded-full text-sm outline-none w-full md:w-56" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-amber-900 text-white uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Customer Info</th>
                <th className="px-4 py-3">Ordered Items</th>
                <th className="px-4 py-3">Grand Total</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-amber-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="font-bold text-gray-800">{order.customerName}</div>
                      <div className="text-xs text-gray-500">📞 {order.phone}</div>
                      <div className="text-xs text-gray-400 mt-0.5 italic">📍 {order.address}</div>
                      {order.note && <div className="text-xs text-amber-700 font-medium mt-0.5">📝 {order.note}</div>}
                    </td>
                    <td className="px-4 py-3">
                      {order.items.map((it, idx) => (
                        <div key={idx} className="font-medium text-gray-700">🍰 {it.name} (x{it.quantity})</div>
                      ))}
                    </td>
                    <td className="px-4 py-3 font-black text-amber-900 text-base">{order.totalPrice.toLocaleString()} MMK</td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex justify-center gap-2">
                        <button onClick={() => startEdit(order)} className="p-1.5 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-all">✏️</button>
                        <button onClick={() => setOrders(orders.filter(o => o.id !== order.id))} className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all">❌</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-10 text-center text-gray-400 italic">No matching orders found...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}