import { getAllTodos,addTodo } from "@/services/todo.service";
import { NextResponse } from "next/server";

export async function GET(){
    const todos = getAllTodos();
    return NextResponse.json(todos);
}

export async function POST(request){
    try{
        const body = await request.json();
        const newTodo = addTodo(body.task);
        return NextResponse.json({message:"Success",data:newTodo},{status:201})
    }catch(error){
        return NextResponse.json({error:error.message},{status:400});
    }
}