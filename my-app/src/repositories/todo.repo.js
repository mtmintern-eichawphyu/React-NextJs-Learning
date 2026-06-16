let todosTable = [
    { id: 1, task: "Go back Home", completed: false }
];

export function findAll(){
    return todosTable;
}

export function create(newtask){
    const newTodo = {
        id: todosTable.length + 1,
        task: newtask,
        completed: false
    }
    todosTable.push(newTodo);
    return newTodo;
}


export function findByID(id){
    return todosTable.find(todo => todo.id === Number(id));
}


export function updateStatus(id, completed){
    const todo = findByID(id);
    if(todo){
        todo.completed = completed;
    }
    return todo;
}

export function updateText(id, newTaskText) {
    const todo = findByID(id);
    if (todo) {
        todo.task = newTaskText; 
    }
    return todo;
}


export function remove(id){
    const index = todosTable.findIndex(todo => todo.id === Number(id));
    if (index !== -1) {
        const deletedTodo = todosTable[index];
        todosTable.splice(index, 1); 
        return deletedTodo;
    }
    return null;
}