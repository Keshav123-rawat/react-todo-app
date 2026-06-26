import { useState } from "react";
import Header from "./components/Header";
import ToDoList from "./components/ToDoList";
import "./App.css";

export default function App(){

const [tasks,setTasks]=useState([]);
const [value,setValue]=useState("");

const addTask=()=>{
if(!value.trim()) return;

setTasks([
...tasks,
{
id:Date.now(),
text:value,
completed:false
}
]);

setValue("");
};

const toggleTask=(id)=>{
setTasks(
tasks.map(item=>
item.id===id
?{
...item,
completed:!item.completed
}
:item
)
);
};

const deleteTask=(id)=>{
setTasks(
tasks.filter(
t=>t.id!==id
)
);
};

const editTask=(id,text)=>{
setTasks(
tasks.map(
t=>
t.id===id
?{
...t,
text
}
:t
)
);
};

return(
<div className="container">

<Header/>

<div className="input-row">

<input
placeholder="Please Enter a New task"
value={value}
onChange={(e)=>
setValue(e.target.value)}
/>

<button
className="add-btn"
onClick={addTask}
>
ADD
</button>

</div>

<ToDoList
tasks={tasks}
toggleTask={toggleTask}
deleteTask={deleteTask}
editTask={editTask}
/>

</div>
);
}