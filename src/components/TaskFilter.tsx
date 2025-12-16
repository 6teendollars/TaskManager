import type { Filter } from '../type';

type taskFilterProps = {
    filter: Filter;
    onFilterChange: (filter: Filter) => void;

}


function TaskFilter ({ filter, onFilterChange}: taskFilterProps){
    return(
        <div className='flex gap-4 '>
            <button onClick={() => onFilterChange("all")} disabled={filter === "all"} className='hover:bg-green-300'>all</button>
            <button onClick={() => onFilterChange("active")} disabled={filter === "active"} className='hover:bg-yellow-300'>acitve</button>
            <button onClick={() => onFilterChange("completed")} disabled={filter === "completed"} className='hover:bg-gray-300'>completed</button>

        </div>
    )

}

export default TaskFilter;