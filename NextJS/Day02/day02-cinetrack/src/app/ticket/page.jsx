"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SeatSelection(){
    const [selectedSeat,setSelectedSeat] = useState("");
    const router = useRouter();

    const seats = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3"];

    const handleConfirm = () => {
        if(!selectedSeat){
            return ("Please select a seat first!");
        }

        router.push(`/ticket/${selectedSeat}`);
    }

    return(
        <div className="min-h-[80vh] flex items-center justify-center bg-slate-950 p-4">
      <div className="w-full max-w-md p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-6 text-center">
        <h2 className="text-xl font-black text-white">Select Your Seat 🎬</h2>
        
        {/* Cinema Screen Indicator */}
        <div className="w-full h-2 bg-slate-700 rounded-full shadow-[0_4px_20px_rgba(255,255,255,0.1)] mb-8" />
        <h2 className="text-sm text-blue-400 tracking-widest -mt-4">🔵 Navigation using useRouter</h2>

        <div className="grid grid-cols-3 gap-4 p-4">
          {seats.map((seat) => (
            <button
              key={seat}
              onClick={() => setSelectedSeat(seat)}
              className={`p-4 rounded-xl font-bold transition-all text-sm border ${
                selectedSeat === seat
                  ? "bg-amber-500 text-slate-950 border-amber-400 scale-105"
                  : "bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700"
              }`}
            >
              💺 {seat}
            </button>
          ))}
        </div>
        {/* Selected Seat Display & Next Button */}
        <div className="pt-4 border-t border-slate-800 space-y-4">
          <p className="text-sm text-slate-400">
            Selected Seat: <span className="text-amber-500 font-bold">{selectedSeat || "None"}</span>
          </p>
          <button
            onClick={handleConfirm}
            className="w-full py-3 bg-amber-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 hover:bg-amber-400 transition-colors"
          >
            Confirm Seat & Continue
          </button>
        </div>
      </div>
    </div>
    )
}