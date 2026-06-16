import { 
    findAll,
    create,
    findByID,
    updateStatus,
    updateText,
    remove 
} from './../repositories/todo.repo';

export function getAllTodos(){
    return findAll();
}

export function addTodo(task){
    if(!task || task.trim() === ""){
        throw new Error("Fill task first!"); 
    }

    if(task.trim().length < 3){
        throw new Error("Task must be at least 3 characters!");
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

export function updateTodoText(id, newTaskText) {
  const todo = findByID(id);
  if (!todo) {
    throw new Error("Doesn't find the todo to update!");
  }

  if (!newTaskText || newTaskText.trim() === "") {
    throw new Error("Updated task cannot be empty!");
  }

  if (newTaskText.trim().length < 3) {
    throw new Error("Updated task must be at least 3 characters!");
  }


 return updateText(id,newTaskText.trim());
}

export function deleteTodoById(id) {
  const todo = findByID(id);
  if (!todo) {
    throw new Error("Doesn't find!");
  }
  return remove(id);
}