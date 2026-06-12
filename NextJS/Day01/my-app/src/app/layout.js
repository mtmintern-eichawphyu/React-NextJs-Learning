// app/layout.js
import "@/app/globals.css"; 
import { UserProvider } from "@/app/provider"; 

export const metadata = {
  title: "Erin's Space 🚀",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 antialiased min-h-screen">
        <UserProvider>
          {children} 
        </UserProvider>
      </body>
    </html>
  );
}