import type { Filter } from '../type';

type taskFilterProps = {
    filter: Filter;
    onFilterChange: (filter: Filter) => void;

}


function TaskFilter ({ filter, onFilterChange}: taskFilterProps){
    return(
        <div>
            <button onClick={() => onFilterChange("all")} disabled={filter === "all"}>all</button>
            <button onClick={() => onFilterChange("active")} disabled={filter === "active"}>acitve</button>
            <button onClick={() => onFilterChange("completed")} disabled={filter === "completed"}>completed</button>

        </div>
    )

}

export default TaskFilter;