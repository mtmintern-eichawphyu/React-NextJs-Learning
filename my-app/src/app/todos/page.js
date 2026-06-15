"use client";
import { useState, useEffect } from "react";
import TodoForm from "@/components/todoForm";

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);


  const fetchTodos = async () => {
    try {
      const res = await fetch("/api/todos");
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        await fetchTodos();
      } catch (error) {
        console.error(error);
      }
    };
    loadInitialData();
  }, []);


  const handleToggle = async (id, currentStatus) => {
    await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !currentStatus }),
    });
    fetchTodos(); 
  };

 
  const handleDelete = async (id) => {
    if (confirm("Are you sure?")) {
      await fetch(`/api/todos/${id}`, { method: "DELETE" });
      fetchTodos(); 
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-md mx-auto bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-white/50">
        
       
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-indigo-600 text-center mb-2">
          Erin Todo List ✨
        </h1>
        <p className="text-gray-500 text-center text-sm mb-8">
          Next.js Route Handler Practice
        </p>

      
        <TodoForm onTodoAdded={fetchTodos} />

       
        {loading ? (
          <p className="text-center text-gray-400 text-sm">Loading data...</p>
        ) : todos.length === 0 ? (
          <p className="text-center text-gray-400 text-sm my-6">Nothing to do</p>
        ) : (
          <div className="space-y-3">
            {todos.map((todo) => (
              <div
                key={todo.id}
                className={`flex items-center justify-between p-4 bg-white border rounded-2xl shadow-sm transition-all group ${
                  todo.completed ? "border-green-100 bg-green-50/30" : "border-purple-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo.id, todo.completed)}
                    className="w-5 h-5 accent-purple-600 rounded-lg cursor-pointer"
                  />
                  <span className={`font-medium transition-all ${
                    todo.completed ? "line-through text-gray-400" : "text-gray-700"
                  }`}>
                    {todo.task}
                  </span>
                </div>

                <button
                  onClick={() => handleDelete(todo.id)}
                  className="text-red-400 hover:text-red-600 text-sm font-medium p-1 opacity-0 group-hover:opacity-100 transition-all"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}