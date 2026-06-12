// src/app/movie/page.jsx
import Link from "next/link"; 

async function getAllMovies() {
  const res = await fetch('http://localhost:3000/movies.json', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error("Failed to fetch data!");
  }
  return res.json();
}

export default async function MoviePage() {
  const allmovies = await getAllMovies();

  return (
    <div className="p-8 space-y-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-black text-amber-500">Explore Movies 🎬</h1>
      <h2 className="text-m text-blue-400">🔵 Dynamic Local Data fetching</h2>
      
      <div className="grid gap-4 sm:grid-cols-3">
        {allmovies.map((movie) => (
          <Link 
            href={`/movie/${movie.id}`} 
            key={movie.id} 
            className="p-4 bg-slate-900 border border-slate-800 rounded-xl hover:border-amber-500/40 transition-colors group block cursor-pointer"
          >
            <h2 className="text-lg font-bold text-white group-hover:text-amber-500 transition-colors">
              {movie.title}
            </h2>
            <p className="text-sm text-slate-400 mt-1">{movie.year} | Rating: ⭐ {movie.rating}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}