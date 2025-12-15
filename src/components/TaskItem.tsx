import type { Task } from '../type';

type TaskItemProps = {
    task: Task;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
};

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <li>
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
            />
            {task.title}
            <button onClick={() => onDelete(task.id)}>x</button>
        </li>
    );
}

export default TaskItem;
