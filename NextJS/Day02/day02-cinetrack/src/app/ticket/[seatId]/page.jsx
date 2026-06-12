// src/app/ticket/[seatId]/page.jsx
"use client";
import { useState, use } from "react";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const ticketSchema = z.object({
   name: z.string().min(3,"Name must be at least 3 characters long." ),
   age:z.coerce.number().min(13,"you must be at least 13 years old to watch."),
   phone:z.string().regex(/^09\d{9}$/, "Invalid Phone! Must start with 09 and be 9-11 digits.")
});

export default function TicketForm({ params }) {
  const { seatId } = use(params);
  const [success, setSuccess] = useState("");
 
  const {
    register,
    handleSubmit,
    formState:{errors},
    reset
  }=useForm({
    resolver:zodResolver(ticketSchema),
    mode:"onChange"})

  const onSubmit = (data) => {
    setSuccess(`🎟️ Ticket confirmed!`);
    reset();
  };

  return (
   <div className="min-h-[80vh] flex items-center justify-center bg-slate-950 p-4">
      <div className="w-full max-w-md p-6 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl space-y-6">
        <h2 className="text-sm text-blue-400 tracking-widest -mt-4">🔵 Zod Validation <br></br>🔵 Zod Resolver</h2>
        <h2 className="text-xl font-black text-white text-center">Customer Info 📝</h2>

        {success && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm rounded-xl text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Seat Info */}
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col space-y-1.5 col-span-1">
              <p className="text-sm font-medium text-slate-300">Selected Seat</p>
              <p className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-amber-500 text-xl font-bold text-center">
                💺 {seatId}
              </p>
            </div>
            
            {/* Name Input */}
            <div className="flex flex-col space-y-1.5 col-span-2">
              <label className="text-sm font-medium text-slate-300">Name</label>
              
              <input
                type="text"
                {...register("name")}
                className={`px-4 py-2 bg-slate-950 border rounded-xl text-white text focus:outline-none transition-colors ${
                  errors.name ? "border-rose-500 focus:border-rose-500" : "border-slate-800 focus:border-amber-500"
                }`}
                placeholder="Your Name"
              />
            
              {errors.name && <p className="text-xs text-rose-500 pl-1">{errors.name.message}</p>}
            </div>
          </div>

          {/* Age & Phone Row */}
          <div className="grid grid-cols-3 gap-4">
            {/* Age Input */}
            <div className="flex flex-col space-y-1.5 col-span-1">
              <label className="text-sm font-medium text-slate-300">Age</label>
              <input
                type="number"
                {...register("age")}
                className={`px-4 py-2 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none transition-colors ${
                  errors.age ? "border-rose-500 focus:border-rose-500" : "border-slate-800 focus:border-amber-500"
                }`}
                placeholder="20"
              />
              {errors.age && <p className="text-xs text-rose-500 pl-1">{errors.age.message}</p>}
            </div>
            
            {/* Phone Input */}
            <div className="flex flex-col space-y-1.5 col-span-2">
              <label className="text-sm font-medium text-slate-300">Phone</label>
              <input
                type="tel"
                {...register("phone")}
                className={`px-4 py-2 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none transition-colors ${
                  errors.phone ? "border-rose-500 focus:border-rose-500" : "border-slate-800 focus:border-amber-500"
                }`}
                placeholder="09..."
              />
              {errors.phone && <p className="text-xs text-rose-500 pl-1">{errors.phone.message}</p>}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-amber-500 text-slate-950 font-bold rounded-xl shadow-lg hover:bg-amber-400 transition-colors mt-2"
          >
            Complete Booking
          </button>
        </form>
      </div>
    </div>
  );
}