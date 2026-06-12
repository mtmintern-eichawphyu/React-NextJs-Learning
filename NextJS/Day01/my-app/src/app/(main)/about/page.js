import { Suspense } from 'react';

async function SlowQuoteComponent() {
  const res = await fetch('https://dummyjson.com/quotes/random', { cache: 'no-store' });
  const data = await res.json();
  
  return (
    <div className="bg-linear-to-br from-indigo-50/50 to-slate-50 border border-indigo-100 p-6 rounded-2xl relative overflow-hidden group">
      <span className="absolute -top-2 -left-1 text-8xl text-indigo-200/40 font-serif pointer-events-none select-none">“</span>
      
      <div className="relative space-y-3 pl-4">
        <p className="text-base font-medium text-slate-800 leading-relaxed italic">
          {data.quote}
        </p>
        <div className="flex items-center space-x-2">
          <span className="w-4 h-0.5 bg-indigo-500 rounded-full"></span>
          <p className="text-xs font-bold text-indigo-600 tracking-wide uppercase">
            {data.author}
          </p>
        </div>
      </div>
    </div>
  );
}

function QuoteFallback() {
  return (
    <div className="border border-slate-100 p-6 rounded-2xl space-y-4 bg-white animate-pulse">
      <div className="space-y-2">
        <div className="h-4 bg-slate-200 rounded-md w-full"></div>
        <div className="h-4 bg-slate-200 rounded-md w-5/6"></div>
      </div>
      <div className="flex items-center space-x-2 pt-2">
        <div className="w-4 h-0.5 bg-slate-200"></div>
        <div className="h-3 bg-slate-200 rounded-md w-24"></div>
      </div>
    </div>
  );
}


export default function HomePage() {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 space-y-8">
      
      <div className="space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-slate-900">
          About Page ✨
        </h1>
        <p className="text-sm font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl inline-flex items-center space-x-1.5">
          <span>⚡</span>
          <span>This text appears without needing to wait for the API!</span>
        </p>
      </div>

      <hr className="border-slate-100" />

      <div className="space-y-3"> 
        <Suspense fallback={<QuoteFallback />}>
          <SlowQuoteComponent />
        </Suspense>
      </div>

    </div>
  );
}