import { NextResponse } from "next/server";
import { toggleTodoStatus, updateTodoText, deleteTodoById } from "@/services/todo.service.js";


export async function PUT(request, { params }) {
  try {
    const { id } = await params; 
    const body = await request.json();
    
    let updatedTodo;

    if (body.task !== undefined) {
      updatedTodo = updateTodoText(id, body.task);
    } 

    else if (body.completed !== undefined) {
      updatedTodo = toggleTodoStatus(id, body.completed);
    } 
   
    else {
      throw new Error("No update data provided!");
    }

    return NextResponse.json({ message: "Updated successfully", data: updatedTodo });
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