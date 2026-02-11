const TodoInfo = (props) => {
    const {
        totalTasks,
        doneTasks,
        onDeleteAllTasksButtonClick,
    } = props;

    const hasTasks = totalTasks > 0;

    return (
        <div className="todo__info">
            <div className="todo__total-tasks">Done {doneTasks} from {totalTasks}</div>
            { hasTasks && (
                <button className="todo__delete-all-button" type="button" onClick={onDeleteAllTasksButtonClick}>
                    Delete all
                </button>
            )}
        </div>
    )
}

export default TodoInfo