import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const cakeSchema = z.object({
  cakename: z.string().min(3, "Cakename must be at least 3 characters"),
  price: z.coerce.number().gt(0, "Price must be greater than zero"),
  quantity: z.coerce.number().int().gt(0, "Quantity must be greater than zero")
});

export function OrderForm() {
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("cake_orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(cakeSchema), 
    mode: "onChange"
  });

  useEffect(() => {
    localStorage.setItem("cake_orders", JSON.stringify(orders));
  }, [orders]);

  const totalEarnings = orders.reduce(
    (sum, order) => sum + order.price * order.quantity,
    0
  );

  const totalItemsSold = orders.reduce((sum, order) => sum + order.quantity, 0);

  const filteredOrders = orders.filter((order) =>
    order.cakename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const startEdit = (order) => {
    setEditingId(order.id);
    setValue("cakename", order.cakename);
    setValue("price", order.price);
    setValue("quantity", order.quantity);
  };

  const onOrderSubmit = (data) => {
    if (editingId) {
      const updatedOrders = orders.map((order) =>
        order.id === editingId ? { ...order, ...data } : order
      );
      setOrders(updatedOrders);
      setEditingId(null);
    } else {
      const newOrder = { ...data, id: crypto.randomUUID() };
      setOrders([...orders, newOrder]);
    }
    reset(); 
  };

  const deleteOrder = (id) => {
    const updatedOrders = orders.filter((order) => order.id !== id);
    setOrders(updatedOrders);
    if (editingId === id) setEditingId(null); 
  };

  return (

    <div style={{ display: "flex", gap: "40px", padding: "20px", fontFamily: "sans-serif" }}>
      
      <div style={{ maxWidth: "400px", flex: "1", border: "2px solid #67390b", borderRadius: "12px", padding: "24px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backgroundColor: "#ffffff", height: "fit-content" }}>
        <form onSubmit={handleSubmit(onOrderSubmit)}>
          <h2 style={{ color: "#67390b", marginTop: 0, marginBottom: "20px" }}>
            {editingId ? "📝 Update Order" : "🧁 Cake Order"}
          </h2>
      
          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", color: "#67390b", textAlign: "left" }}>Item name</label>
            <input type="text" placeholder="Enter cake name" {...register("cakename")} style={{ width: "90%", padding: "10px", borderRadius: "6px", border: errors.cakename ? "2px solid red" : "1px solid #67390b", outline: "none", display: "block" }} />
            {errors.cakename && <p style={{ color: "red", fontSize: "13px", margin: "6px 0 0 0", textAlign: "left" }}>⚠️ {errors.cakename.message}</p>}
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", color: "#67390b", textAlign: "left" }}>Price</label>
            <input type="number" placeholder="Enter price" {...register("price")} style={{ width: "90%", padding: "10px", borderRadius: "6px", border: errors.price ? "2px solid red" : "1px solid #67390b", outline: "none", display: "block" }} />
            {errors.price && <p style={{ color: "red", fontSize: "13px", margin: "6px 0 0 0", textAlign: "left" }}>⚠️ {errors.price.message}</p>}
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", fontWeight: "600", marginBottom: "6px", color: "#67390b", textAlign: "left" }}>Quantity</label>
            <input type="number" placeholder="Enter quantity" {...register("quantity")} style={{ width: "90%", padding: "10px", borderRadius: "6px", border: errors.quantity ? "2px solid red" : "1px solid #67390b", outline: "none", display: "block" }} />
            {errors.quantity && <p style={{ color: "red", fontSize: "13px", margin: "6px 0 0 0", textAlign: "left" }}>⚠️ {errors.quantity.message}</p>}
          </div>

          <button type="submit" style={{ width: "100%", backgroundColor: editingId ? "#3182ce" : "#67390b", color: "white", padding: "12px", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", fontSize: "15px" }}>
            {editingId ? "Save Changes" : "Submit Order"}
          </button>
          
          {editingId && (
            <button type="button" onClick={() => { setEditingId(null); reset(); }} style={{ width: "100%", backgroundColor: "#e2e8f0", color: "#4a5568", padding: "10px", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", fontSize: "14px", marginTop: "10px" }}>
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      <div style={{ flex: "2" }}>
        
        <div style={{ display: "flex", gap: "20px", marginBottom: "24px" }}>
          
          <div style={{ flex: "1", backgroundColor: "#fffdfa", border: "1px solid #e2e8f0", borderTop: "4px solid #1bba2b", borderRadius: "10px", padding: "16px", boxShadow: "0 2px 4px rgba(0,0,0,0.02)", textAlign: "left" }}>
            <span style={{ fontSize: "14px", color: "#718096", fontWeight: "600" }}>💰 Total Revenue</span>
            <h2 style={{ margin: "8px 0 0 0", color: "#1bba2b", fontSize: "28px" }}>{totalEarnings} MMK</h2>
          </div>

          <div style={{ flex: "1", backgroundColor: "#fffdfa", border: "1px solid #e2e8f0", borderTop: "4px solid #1986b8", borderRadius: "10px", padding: "16px", boxShadow: "0 2px 4px rgba(0,0,0,0.02)", textAlign: "left" }}>
            <span style={{ fontSize: "14px", color: "#718096", fontWeight: "600" }}>📦 Total Cakes Sold</span>
            <h2 style={{ margin: "8px 0 0 0", color: "#1986b8", fontSize: "28px" }}>{totalItemsSold} pcs</h2>
          </div>

        </div>

        <h2 style={{ color: "#af631c", marginTop: 0, marginBottom: "20px" }}>📋 Order List ({orders.length})</h2>
        
        <div style={{ marginBottom: "20px" }}>
          <input 
            type="text" 
            placeholder="🔍 Search by cake name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)} 
            style={{ width: "50%", padding: "10px 15px", borderRadius: "20px", border: "1px solid #cbd5e0", outline: "none", boxShadow: "0 2px 4px rgba(0,0,0,0.02)" }}
          />
        </div>

        {orders.length === 0 ? (
          <p style={{ color: "#718096", fontStyle: "italic" }}>မှာယူထားတဲ့ ကိတ်မုန့်စာရင်း မရှိသေးပါဘူးဗျာ...</p>
        ) : filteredOrders.length === 0 ? (
          <p style={{ color: "#e53e3e", fontStyle: "italic" }}>"{searchQuery}" နဲ့ ကိုက်ညီတဲ့ ကိတ်မုန့် ရှာမတွေ့ပါဘူးဗျာ...</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", backgroundColor: "#fffdfa", borderRadius: "8px", overflow: "hidden", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
            <thead>
              <tr style={{ backgroundColor: "#67390b", color: "white", textAlign: "left" }}>
                <th style={{ padding: "12px 16px" }}>Item Name</th>
                <th style={{ padding: "12px 16px" }}>Price</th>
                <th style={{ padding: "12px 16px" }}>Quantity</th>
                <th style={{ padding: "12px 16px" }}>Total</th>
                <th style={{ padding: "12px 16px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, index) => (
                <tr key={order.id} style={{ backgroundColor: index % 2 === 0 ? "#ffffff" : "#f7fafc", borderBottom: "1px solid #e2e8f0" }}>
                  <td style={{ padding: "12px 16px", fontWeight: "600", color: "#2d3748" }}>🍰 {order.cakename}</td>
                  <td style={{ padding: "12px 16px", color: "#4a5568" }}>{order.price} MMK</td>
                  <td style={{ padding: "12px 16px", color: "#4a5568" }}>{order.quantity} pcs</td>
                  <td style={{ padding: "12px 16px", fontWeight: "bold", color: "#67390b" }}>{order.price * order.quantity} MMK</td>
                  <td style={{ padding: "12px 16px", display: "flex", gap: "8px" }}>
                    <button type="button" onClick={() => startEdit(order)} style={{ backgroundColor: "#1bba2b", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>
                      ✏️
                    </button>
                    <button type="button" onClick={() => deleteOrder(order.id)} style={{ backgroundColor: "#e53e3e", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "13px" }}>
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
);
}