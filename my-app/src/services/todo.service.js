import { 
    findAll,
    create,
    findByID,
    updateStatus,
    remove } from './../repositories/todo.repo';

    export function getAllTodos(){
        return findAll();
    }

    export function addTodo(task){
        if(!task || task.trim() === ""){
            throw new error("Fill task first!")
        }

        if(task.length < 3){
            throw new error("Task must be at least 2 words")
        }

        return create(task);
    }

export function toggleTodoStatus(id, completed) {
  const todo = findByID(id);
  if (!todo) {
    throw new Error("Doesn't find!");
  }
  return updateStatus(id, completed);
}

export function deleteTodoById(id) {
  const todo = findByID(id);
  if (!todo) {
    throw new Error("Doesn't find!");
  }
  return remove(id);
}