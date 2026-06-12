// app/components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
   
    <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          <div className="shrink-0">
            <Link href="/" className="group flex items-center space-x-2">
              <span className="text-2xl transition-transform duration-300 group-hover:scale-125">
                🎬
              </span>
              <h1 className="text-xl font-black tracking-wider text-white">
                MOVIE <span className="text-amber-500">STUDIO</span>
              </h1>
            </Link>
          </div>

          <div className="flex items-center space-x-1 sm:space-x-4">
            <Link 
              href="/" 
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-amber-500"
            >
              Home
            </Link>
            
            <Link 
              href="/movie" 
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-amber-500"
            >
              Movie
            </Link>

            <Link 
              href="/ticket" 
              className="ml-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 hover:bg-amber-400 active:scale-95"
            >
              Buy Ticket 🎟️
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}
