import {useState} from 'react';
import type { Task, Filter } from './type';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import TaskFilter from './components/TaskFilter';


function App() {

  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  //add task function
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };

    setTasks((prev => [...prev, newTask]))
  }

  //toggle task completion
  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(task => task.id === id ? {...task, completed: !task.completed}: task))
  }

  //delete task
  const deleteTask = (id: number) =>{
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  //filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  })
return (
    <div className='mt-4 max-w-md mx-auto p-4 bg-white rounded shadow'>
      <h1>Task manager</h1>

      <TaskInput onAddTask={addTask}/>
      <TaskFilter filter={filter} onFilterChange={setFilter} />

  <TaskList 
  tasks={filteredTasks}
  onToggle={toggleTask}
  onDelete={deleteTask}
  />
    </div>
)

}

export default App;