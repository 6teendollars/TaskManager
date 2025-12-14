import {useState} from 'react';

import { Task } from './type';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';


function App() {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = (title: string) => {
    // Function to add a new task
  }
const toggleTask => (id: string) =>{
    // Function to toggle task completion
}

const deleteTask = (id: string) =>{
    // Function to delete a task
}

return (
    <div>
      <TaskInput onAddTask={addTask} />
      <TaskList
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />  
    </div>
)

}

export default App;