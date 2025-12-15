import {  useState } from "react";

type TaskInputProps = {
    onAddTask: (title: string) => void;
}

function TaskInput({ onAddTask }: TaskInputProps){
    //local state to manage input value
    //handle submit / button click
    const [title, setTitle] = useState("")

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
        // console.log(e.target.value);
    }

    const handleAddTask = () => {
        //   console.log("Task added:", title);
        if(title.trim())return;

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