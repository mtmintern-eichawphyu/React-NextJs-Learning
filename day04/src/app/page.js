import ProductForm from "@/components/products/ProductForm";
import ProductList from "@/components/products/ProductList";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F7F4] p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-[#2C3E2E] tracking-tight mb-2">
            Erin Stock System 
          </h1>
          <p className="text-sm font-medium text-[#6B8E70]">
            Next.js & MySQL
          </p>
          <div className="h-1 w-20 bg-[#4A6B4E] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 🚀 Grid Layout: Form & Table  */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Product Form  */}
          <div className="lg:col-span-1">
            <ProductForm />
          </div>
          
          {/*  Product List Table  */}
          <div className="lg:col-span-2">
            <ProductList />
          </div>

        </div>
      </div>
    </main>
  );
}