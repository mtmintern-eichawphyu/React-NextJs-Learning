import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ThemeProvider } from "./ThemeProvider";
import { ThemeContext } from "./ThemeContext";
import { useContext } from "react";
import { MySettingPage } from "./MySettingPage"; 
import { Quote } from "./Quote";
import { OrderForm } from "./CakeOrderForm";

const CAKE_MENU = [
  { id: "c1", name: "Chocolate Fudge Cake", price: 5000, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&auto=format&fit=crop&q=60" },
  { id: "c2", name: "Red Velvet Cake", price: 8000, image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=300&auto=format&fit=crop&q=60" },
  { id: "c3", name: "Matcha Green Tea Cake", price: 6500, image: "https://images.unsplash.com/photo-1535141192574-5d4897c13636?w=300&auto=format&fit=crop&q=60" },
  { id: "c4", name: "Strawberry Cream Cake", price: 7000, image: "https://images.unsplash.com/photo-1464305795204-6f5bdf7aff91?w=300&auto=format&fit=crop&q=60" }
];

function MainLayout() {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "Light";

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("cake_orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  const [quantities, setQuantities] = useState({ c1: 0, c2: 0, c3: 0, c4: 0 });

  useEffect(() => {
    localStorage.setItem("cake_orders", JSON.stringify(orders));
  }, [orders]);

  const totalEarnings = orders.reduce((sum, order) => sum + order.totalPrice, 0);
  const totalItemsSold = orders.reduce((sum, order) => sum + order.totalQty, 0);

  return (
    <Router>
      <div className={`min-h-screen p-6 transition-all duration-300 ${
        isLight ? "bg-amber-50 text-gray-900" : "bg-zinc-950 text-amber-200"
      }`}>
        
        {/* Top Header & Mode Changer */}
        <header className="flex flex-col gap-3 backdrop-blur-sm p-4 bg-zinc-400/30 rounded-xl shadow-sm w-full mb-6">
          <div className="self-end z-10">
            <MySettingPage /> 
          </div>
          <h1 className={`text-3xl md:text-4xl font-black text-center ${isLight ? "text-amber-950" : "text-gray-300"}`}>
            🍰 Erin's Cake Order Station
          </h1>

          {/* 🟢 Navigation Tabs Bar */}
          <nav className="flex justify-center gap-4 mt-4 border-t border-amber-900/10 pt-4 font-semibold">
            <Link to="/" className="px-4 py-2 bg-amber-900/10 hover:bg-amber-900/20 rounded-full transition-all">🏠 Dashboard Home</Link>
            <Link to="/menu" className="px-4 py-2 bg-amber-900/10 hover:bg-amber-900/20 rounded-full transition-all">🍰 Cake Menu</Link>
            <Link to="/customer" className="px-4 py-2 bg-amber-900/10 hover:bg-amber-900/20 rounded-full transition-all">👤 Customer & Orders</Link>
          </nav>
        </header>

        {/* 🟢 Сhanging Pages Area */}
        <Routes>
          {/* 1. Home Page Route */}
          <Route path="/" element={
            <div className="space-y-6">
              <Quote />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-green-500 text-center">
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">📦 Total Revenue</p>
                  <h3 className="text-4xl font-black text-green-600 mt-2">{totalEarnings.toLocaleString()} MMK</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-blue-500 text-center">
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-wider">📦 Total Items Sold</p>
                  <h3 className="text-4xl font-black text-blue-600 mt-2">{totalItemsSold} pcs</h3>
                </div>
              </div>
            </div>
          } />

         {/* 2. Menu Selection Page Route */}
<Route path="/menu" element={
  <div className="max-w-4xl mx-auto space-y-6 text-gray-900">
    <h3 className="text-2xl font-bold text-center mb-2">🍰 Select Cakes from Menu</h3>
    <p className="text-center text-sm text-gray-500 mb-6">Choose your favorite cakes.</p>
    
    {/* Cake Grid Cards Section */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {CAKE_MENU.map((cake) => {
        const currentQty = quantities[cake.id] || 0;
        return (
          <div key={cake.id} className={`bg-white rounded-xl shadow-md overflow-hidden border transition-all flex h-36 ${currentQty > 0 ? "border-amber-900 ring-4 ring-amber-100" : "border-gray-100"}`}>
            <img src={cake.image} alt={cake.name} className="w-32 h-full object-cover" />
            <div className="p-4 flex flex-col justify-between flex-1">
              <div>
                <h4 className="font-bold text-lg line-clamp-1">{cake.name}</h4>
                <p className="text-amber-800 font-semibold">{cake.price.toLocaleString()} MMK</p>
              </div>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setQuantities(p => ({...p, [cake.id]: Math.max(0, currentQty - 1)}))} className="w-8 h-8 bg-gray-100 hover:bg-gray-200 text-xl font-bold rounded-full flex items-center justify-center">-</button>
                <span className="font-bold text-lg w-6 text-center">{currentQty}</span>
                <button type="button" onClick={() => setQuantities(p => ({...p, [cake.id]: currentQty + 1}))} className="w-8 h-8 bg-amber-900 hover:bg-amber-800 text-white text-xl font-bold rounded-full flex items-center justify-center">+</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>

    {/* to confirm order data */}
    {CAKE_MENU.some(cake => quantities[cake.id] > 0) && (
      <div className="mt-8 bg-white border border-amber-900/30 rounded-2xl shadow-xl overflow-hidden max-w-2xl mx-auto animate-fade-in">
        
        {/* Boucher Header */}
        <div className="bg-amber-900 text-white px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span>🧾</span>
            <h4 className="font-bold text-lg tracking-wide uppercase">Order Preview Boucher</h4>
          </div>
          <span className="text-xs bg-amber-800 text-amber-200 px-2 py-1 rounded-md font-mono">Pending Confirmation</span>
        </div>

        {/* Boucher Items Table List */}
        <div className="p-6 space-y-4">
          <div className="border-b border-gray-100 pb-2 hidden sm:grid grid-cols-12 text-xs font-bold text-gray-400 uppercase tracking-wider">
            <span className="col-span-6">Item Name</span>
            <span className="col-span-2 text-right">Unit Price</span>
            <span className="col-span-2 text-center">Qty</span>
            <span className="col-span-2 text-right">Total</span>
          </div>

          {/* show ordered cake data */}
          <div className="divide-y divide-gray-50 max-h-48 overflow-y-auto pr-1">
            {CAKE_MENU.filter(cake => (quantities[cake.id] || 0) > 0).map((cake) => {
              const qty = quantities[cake.id];
              return (
                <div key={cake.id} className="grid grid-cols-1 sm:grid-cols-12 items-center py-3 text-sm text-gray-700 gap-1 sm:gap-0">
                  <span className="col-span-12 sm:col-span-6 font-semibold text-gray-800">🍰 {cake.name}</span>
                  <span className="col-span-4 sm:col-span-2 sm:text-right text-gray-500">Price:{cake.price.toLocaleString()}</span>
                  <span className="col-span-4 sm:col-span-2 text-left sm:text-center font-bold text-amber-900">Qty: x{qty}</span>
                  <span className="col-span-4 sm:col-span-2 text-right font-bold text-gray-900">{(cake.price * qty).toLocaleString()} MMK</span>
                </div>
              );
            })}
          </div>

          {/* Boucher Total Dot Lines & Grand Total */}
          <div className="border-t border-dashed border-gray-300 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Grand Total Amount</p>
              <h3 className="text-3xl font-black text-amber-950 mt-0.5">
                {CAKE_MENU.reduce((sum, cake) => sum + (cake.price * (quantities[cake.id] || 0)), 0).toLocaleString()} MMK
              </h3>
            </div>
            
            {/* to go customer data fill*/}
            <Link 
              to="/customer" 
              className="w-full sm:w-auto px-8 py-3 bg-amber-900 text-white font-black rounded-xl shadow-md hover:bg-amber-800 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
            >
              <span>✅ Confirm Order</span>
            </Link>
          </div>
        </div>

      </div>
    )}
  </div>
} />

          {/* 3. Customer Register & Table Page Route */}
          <Route path="/customer" element={
            <OrderForm 
              orders={orders} 
              setOrders={setOrders} 
              quantities={quantities} 
              setQuantities={setQuantities} 
              cakeMenu={CAKE_MENU}
            />
          } />
        </Routes>

      </div>
    </Router>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainLayout />
    </ThemeProvider>
  );
}