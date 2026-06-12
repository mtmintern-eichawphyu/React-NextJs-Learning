"use client";
import { useState } from "react";

export default function ReviewSection(){
    const [reviewText,setReviewText] = useState("");
    const [rating,setRating] = useState ("5");

    const [reviews, setReviews] = useState([
    { id: 1, text: "Absolutely loved the cinematography! A masterpiece.", rating: "5" },
    { id: 2, text: "Good movie, but the pacing was a bit slow in the middle.", rating: "4" }
  ]);

  const [error,setError] = useState("");

  const handleReviewSubmit = (e)=>{
    e.preventDefault();
    setError("");

    if(reviewText.trim().length<10){
        setError("Review must be at least 10 characters long.");
        return;
    }

    const newReview = {
        id:Date.now(),
        text:reviewText,
        rating:rating
    }

    setReviews([newReview,...reviews]);
    setReviewText("");
    setRating("5");
  }

  return(
    <div className="mt-12 p-6 bg-slate-900 border border-slate-800 rounded-2xl space-y-6">
      <h2 className="text-m text-blue-400">🔵 Client Component<br></br>🔵 Form Validation using useState,<br></br>🔵 Show review using Spread operator & List rendering</h2>
      <h3 className="text-lg font-bold text-white flex items-center gap-2">
        <span>User Reviews</span> 
        <span className="text-xs bg-slate-800 px-2 py-1 rounded-full text-slate-400">{reviews.length}</span>
      </h3>

      {/* Review Input Form */}
      <form onSubmit={handleReviewSubmit} className="space-y-4">
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium text-slate-400">Write your review:</label>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            className={`w-full p-4 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none focus:border-amber-500 min-h-25 transition-colors ${
              error ? "border-rose-500" : "border-slate-800"
            }`}
            placeholder="Share your thoughts about this movie..."
          />
          {error && <p className="text-xs text-rose-500 font-medium pl-1">{error}</p>}
        </div>

        {/* Rating Star Selector */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-slate-400">Rating:</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-amber-500 text-sm font-bold focus:outline-none"
            >
              <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
              <option value="4">⭐⭐⭐⭐ (4/5)</option>
              <option value="3">⭐⭐⭐ (3/5)</option>
              <option value="2">⭐⭐ (2/5)</option>
              <option value="1">⭐ (1/5)</option>
            </select>
          </div>

          <button
            type="submit"
            className="px-6 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl transition-all active:scale-[0.98] text-sm"
          >
            Submit Review
          </button>
        </div>
      </form>

      {/* Displaying Review List */}
      <div className="pt-6 border-t border-slate-800 space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="p-4 bg-slate-950/60 border border-slate-800/40 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Anonymous User</span>
              <span className="text-amber-500 font-medium">{"⭐".repeat(Number(rev.rating))}</span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{rev.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}