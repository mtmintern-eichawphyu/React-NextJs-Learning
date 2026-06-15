import { NextResponse } from "next/server";
import { toggleTodoStatus, deleteTodoById } from "@/services/todo.service.js";

export async function PUT(request, { params }) {
  try {
    const { id } = await params; 
    const body = await request.json(); 
    
    const updatedTodo = toggleTodoStatus(id, body.completed);
    return NextResponse.json({ message: "Updated", data: updatedTodo });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params; 
    const deletedTodo = deleteTodoById(id);
    return NextResponse.json({ message: "Deleted Successfully", data: deletedTodo });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}