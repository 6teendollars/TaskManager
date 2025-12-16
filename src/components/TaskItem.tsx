import type { Task } from '../type';

type TaskItemProps = {
    task: Task;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <li className="flex items-center justify-between mb-2">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
                className='mr-2'
            />
            <span
            className={`translation-all duration-200 ${task.completed ? 'line-through text-gray-500 opacity-60' : ''}`}
            >{task.title}</span>       
            <button onClick={() => onDelete(task.id)}>x</button>
        </li>
    );
}

export default TaskItem;
