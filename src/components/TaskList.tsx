import type {Task}  from '../type';
import TaskItem from './TaskItem';

type TaskListProps = {
    tasks: Task[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
  
}

function TaskList({ tasks, onToggle, onDelete }: TaskListProps){
    return(
       <ul>
        {tasks.map(task => (
            <TaskItem
            key={task.id}
            task={task} 
            onToggle={onToggle}
            onDelete={onDelete}
            />
        ))}
       </ul>
    )
}

export default TaskList;