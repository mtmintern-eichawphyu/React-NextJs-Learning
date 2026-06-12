import Link from "next/link";

async function getFeatureMovie(){
  const res = await fetch('http://localhost:3000/movies.json',{next:{revalidate:10}});

  if(!res.ok){
    throw new Error('Failed to fetch data!')
  }
  return res.json();
}

export default async function Home() {
 const allmovies =await getFeatureMovie();
 const FeatureMovie = allmovies[0];

 if(!FeatureMovie){
  return <div className="p-8 text-slate-400">No featured movie found today.</div>;
 }

  return ( 
    <div className="p-8 max-w-xl mx-auto space-y-6">
      <div className="flex items-center space-x-2">
        <span className="text-sm font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded">
          TODAY FEATURED
        </span>
      </div>
      <h2 className="text-m text-blue-400">🔵 ISR Data fetching (Revalidates every 10 seconds)</h2>
      <div className="p-6 bg-linear-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-2xl shadow-2xl space-y-4">
        <h1 className="text-3xl font-black text-white tracking-tight">
          {FeatureMovie.title}
        </h1>
        
        <div className="flex items-center space-x-4 text-sm text-slate-400">
          <span>📅 Release: {FeatureMovie.year}</span>
          <span>•</span>
          <span className="text-amber-400 font-bold">⭐ Rating: {FeatureMovie.rating}/10</span>
        </div>

        <div className="p-4 bg-slate-950/60 border border-slate-800/60 rounded-xl space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">🗓️ Next Show Time</p>
          <div className="flex justify-between items-center text-sm">
            <span className="text-white font-medium">Today, 12 June 2026</span>
            <span className="px-2 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold font-mono rounded">
              ⏰ 04:00 PM
            </span>
          </div>
        </div>

        <Link href="/ticket" className="block w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-center rounded-xl transition-all shadow-lg shadow-amber-500/10 active:scale-[0.99]">Book Ticket Now</Link>
      </div>
    </div>
  )
}