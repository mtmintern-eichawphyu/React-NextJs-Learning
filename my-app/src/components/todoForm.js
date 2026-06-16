"use client";
import { useState } from "react";

export default function TodoForm({ onTodoAdded }) {
  const [task, setTask] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "something is wrong!");
      }

      setTask(""); 
      onTodoAdded(); 
    } catch (err) {
      setError(err.message); 
  }
  };
  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={task || ""}
          onChange={(e) => setTask(e.target.value)}
          placeholder="to do..."
          className="flex-1 p-3 border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white/50 backdrop-blur-sm transition-all text-gray-800"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-linear-to-r compression from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg active:scale-95 transition-all"
        >
          Submit
        </button>
      </div>
      {error && <p className="text-red-500 text-sm mt-2 ml-1">⚠️ {error}</p>}
    </form>
  );
}