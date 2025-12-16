import {  useState } from "react";

type TaskInputProps = {
    onAddTask: (title: string) => void;
}

function TaskInput({ onAddTask }: TaskInputProps){
    const [title, setTitle] = useState("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    }

    const handleAddTask = () => {
        if(!title.trim())return;
        onAddTask(title);
        setTitle("");
      
    }

return (
    <div>
        <input type="text" value={title} onChange={handleChange} placeholder="add new task" className="border 2px black rounded-sm p-2"/>
        <button onClick={handleAddTask} className="border black 1px m-4 p-2">Add</button>
    </div>
)

} 
export default TaskInput;