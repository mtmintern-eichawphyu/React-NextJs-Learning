'use client';
import { useContext } from 'react';
import { UserContext } from '@/app/provider'; 
import Link from 'next/link';

export default function Navbar() {
  const { user } = useContext(UserContext); 

  return (
    <nav className="bg-white/85 backdrop-blur-md shadow-sm border-b border-slate-100 sticky top-0 z-50 transition-all">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* left: Logo & Navigation Links */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <Link href="/" className="text-xl font-black tracking-tight text-indigo-600 hover:text-indigo-700 transition active:scale-95">
              Erin<span className="text-slate-800">.Space</span> 🚀
            </Link>
            
            {/* Links */}
            <div className="hidden sm:flex items-center space-x-6 text-sm font-semibold">
              <Link href="/dashboard" className="text-slate-600 hover:text-indigo-600 transition">
                Home
              </Link>
              <span className="text-slate-200">|</span>
              <Link href="/about" className="text-slate-600 hover:text-indigo-600 transition">
                About
              </Link>
            </div>
          </div>

          {/* right: User Profile / Welcome Message */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3 bg-slate-50 border border-slate-100 px-3.5 py-1.5 rounded-full transition-all hover:bg-slate-100">
              {/* Profile Avatar circle */}
              <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                {user ? user.charAt(0).toUpperCase() : "G"}
              </div>
              
              {/* Welcome Text */}
              <span className="text-sm font-medium text-slate-700">
                Hello, <span className="font-bold text-slate-900">{user ? user : "Guest"}</span>
              </span>
            </div>
          </div>

        </div>
      </div>
    </nav>
  );
}