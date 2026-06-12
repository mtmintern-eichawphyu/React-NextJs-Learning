// app/(main)/layout.js
import Navbar from "./Navbar"; // Navbar လမ်းကြောင်း

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar /> 
      <main className="max-w-5xl mx-auto p-4 mt-6">
        {children}
      </main>
    </>
  );
}