/*
import { useState } from "react";

export default function ToDoItem({
task,
toggleTask,
deleteTask,
editTask
}){

const [edit,setEdit]=useState(false);
const [text,setText]=
useState(task.text);

return(

<div className="task">

<div className="left">

<input
type="checkbox"
checked={
task.completed
}
onChange={()=>
toggleTask(task.id)}
/>

{
edit
?

<input
className="edit-input"
value={text}
onChange={(e)=>
setText(
e.target.value
)}
/>

:

<p
className={`task-text ${
task.completed
?"completed"
:""
}`}
>
{task.text}
</p>

}

</div>

<div className="actions">

<button
className="edit-btn"
onClick={()=>{

if(edit)
editTask(
task.id,
text
);

setEdit(!edit);

}}
>

{
edit
?"Save"
:"Edit"
}

</button>

<button
className="delete-btn"
onClick={()=>
deleteTask(
task.id
)}
>
Delete
</button>

</div>

</div>

);
}
*/

import { useState } from "react";

export default function ToDoItem({ task, toggleTask, deleteTask, editTask }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.text);

  const saveEdit = () => {
    if (!value.trim()) return;

    editTask(task.id, value);
    setEditing(false);
  };

  return (
    <div className="task">
      <div className="left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />

        {editing ? (
          <input
            className="edit-input"
            type="text"
            value={value}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
          />
        ) : (
          <span className={`task-text ${task.completed ? "completed" : ""}`}>
            {task.text}
          </span>
        )}
      </div>

      <div className="actions">
        <button
          className="edit-btn"
          onClick={() => {
            if (editing) {
              saveEdit();
            } else {
              setEditing(true);
            }
          }}
        >
          {editing ? "Save" : "Edit"}
        </button>

        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
