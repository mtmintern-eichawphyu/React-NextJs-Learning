"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";

const loginSchema = z.object({
    username:z.string().min(3,"Username must be at least 3 words!"),
    password:z.string().min(4,"Password must be at least 4 words")
});

export default function LoginPage(){
    const [serverError,setServerError] = useState("");
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState:{errors,isSubmitting},
    }=useForm({
        resolver:zodResolver(loginSchema),
    });

    const onSubmit = async(formData) => {
        setServerError("");

        try{
            const res = await fetch("/api/login",{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                body:JSON.stringify(formData),
            });

            const data = await res.json();

            if (res.ok && data.success){
                router.push("/");
                router.refresh();
            }else{
                setServerError(data.message || "Failed login");
            }
        }catch(err){
            setServerError("Server connection lost!");
        }
    }

    return (
    <div className="min-h-screen bg-[#F4F7F4] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-sm border border-[#E2EBE2]">
        
        <h2 className="text-3xl font-extrabold mb-2 text-[#2C3E2E] text-center">Welcome Back 🍵</h2>
        <p className="text-sm text-[#6B8E70] text-center mb-6">Erin Stock System Login</p>

        {/* Database ဘက်က မှားတယ်လို့ ပြန်လာရင် ပြမယ့်စာသား */}
        {serverError && (
          <p className="mb-4 text-sm font-semibold p-2.5 bg-red-50 text-red-600 rounded-lg text-center">
            {serverError}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          
          {/* Username Input */}
          <div>
            <label className="block text-sm font-semibold text-[#4A6B4E]">Username</label>
            <input
              type="text"
              {...register("username")} // 🔑 Hook Form ထဲ ထည့်ခြင်း
              className={`mt-1 block w-full rounded-lg p-2.5 border text-black bg-[#FAFBFB] outline-none transition ${
                errors.username ? "border-red-400 focus:border-red-500" : "border-[#C6D4C6] focus:border-[#4A6B4E]"
              }`}
              placeholder="e.g. erin"
            />
            {/* Zod Error Message ပြသရန်နေရာ */}
            {errors.username && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.username.message}</p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-sm font-semibold text-[#4A6B4E]">Password</label>
            <input
              type="password"
              {...register("password")} // 🔑 Hook Form ထဲ ထည့်ခြင်း
              className={`mt-1 block w-full rounded-lg p-2.5 border text-black bg-[#FAFBFB] outline-none transition ${
                errors.password ? "border-red-400 focus:border-red-500" : "border-[#C6D4C6] focus:border-[#4A6B4E]"
              }`}
              placeholder="••••••••"
            />
            {/* Zod Error Message ပြသရန်နေရာ */}
            {errors.password && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Login ဝင်သည့် ခလုတ် */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#4A6B4E] text-white py-2.5 px-4 rounded-lg hover:bg-[#3B543E] disabled:bg-gray-300 transition font-semibold shadow-sm mt-2"
          >
            {isSubmitting ? "ဝင်ရောက်နေပါသည်..." : "Sign In"}
          </button>
        </form>

      </div>
    </div>
  );
}