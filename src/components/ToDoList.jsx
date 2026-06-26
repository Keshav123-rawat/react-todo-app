import ToDoItem from "./ToDoItem";

export default function ToDoList({
tasks,
toggleTask,
deleteTask,
editTask
}){

return(
<>
{
tasks.map(task=>(
<ToDoItem
key={task.id}
task={task}
toggleTask={toggleTask}
deleteTask={deleteTask}
editTask={editTask}
/>
))
}
</>
);
}