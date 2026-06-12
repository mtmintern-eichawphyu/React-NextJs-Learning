// src/app/movie/[movieId]/page.jsx
import { use } from "react";
import ReviewSection from "./ReviewSection";

async function getMovieDetail(id) {
  const res = await fetch('http://localhost:3000/movies.json', { cache: 'no-store' });
  
  if (!res.ok) {
    throw new Error("Failed to fetch movie details!");
  }

  const movies = await res.json();
  
  /* 💡 movies.json က Array ပုံစံ (ဥပမာ- [{id: 1, title: '...'}]) ဖြစ်နေတတ်လို့ 
     မပြောင်းလဲခင် အယ်ရင်းရဲ့ json ဖိုင်ထဲက id နဲ့ လက်ရှိ URL ကလာတဲ့ id ကို တိုက်စစ်ပြီး ရှာဖွေလိုက်တာပါ*/
  const foundMovie = movies.find((m) => String(m.id) === String(id));

  return foundMovie || { title: "Unknown Movie", year: "N/A", rating: "0", plot: "No details available." };
}  /* find movie with id, if find => show*/

export default function MovieDetailPage({ params }) {
  const { movieId } = use(params);
  
  // Get data from Server Component 
  const movie = use(getMovieDetail(movieId));

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 flex justify-center">
      <div className="w-full max-w-2xl space-y-6 mt-8">
        
        {/* Movie Details Sheet */}
        <div className="space-y-3">
            <h2 className="text-m text-blue-400">🔵 Server Component<br></br>🔵 Dynamic Local Data fetching , Dynamic Routes, Nested Component</h2>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Rating: ⭐ {movie.rating}
          </span>
          <h1 className="text-3xl font-black tracking-tight">
            {movie.title} <span className="text-slate-500 font-normal">({movie.year})</span>
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed pt-2">
            {movie.plot || "No description provided for this movie yet."}
          </p>
        </div>

        {/* Client Component */}
        <ReviewSection />

      </div>
    </div>
  );
}