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
        <input type="text" value={title} onChange={handleChange} placeholder="add new task"/>
        <button onClick={handleAddTask}>Add</button>
    </div>
)

} 
export default TaskInput;