// app/page.js
"use client";

import { useContext, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserContext } from '@/app/provider';

export default function RootLoginPage(){
    const [username, setUSername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { setUser } = useContext(UserContext);
    const router = useRouter();

    const handleLogin = () => {
        if(username === "erin" && password === "349!"){
            setUser(username);
            router.push('/dashboard');
        } else {
            setError("Error: Invalid ID or Password!");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-blue-200">
            <div className="w-full max-w-md bg-blue-300 border border-slate-100 p-8 rounded-3xl shadow-xl space-y-6">
                <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto text-xl font-bold">🔐</div>
                    <h1 className="text-2xl font-black text-slate-900">Welcome Back</h1>
                    <p className="text-sm text-slate-500">Please enter your details to sign in.</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-900 uppercase mb-1.5">Username</label>
                        <input type="text" placeholder="name" value={username} className="text-slate-900 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" onChange={(e) => setUSername(e.target.value)} />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-900 uppercase mb-1.5">Password</label>
                        <input type="password" placeholder="••••••••" value={password} className="text-slate-900 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all" onChange={(e) => setPassword(e.target.value)} />
                    </div>
                </div>

                {error && <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs font-semibold text-rose-600">⚠️ {error}</div>}

                <button onClick={handleLogin} className="w-full bg-indigo-600 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.99] transition-all cursor-pointer">
                    Sign In
                </button>
            </div>
        </div>
    )
}