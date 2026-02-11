import AddTaskForm from './AddTaskForm.jsx'
import SearchTaskForm from './SearchTaskForm.jsx'
import TodoInfo from './TodoInfo.jsx'
import TodoList from './TodoList.jsx'

const Todo = () => {
    const tasks = [
        { id: 'task-1', title: "Buy an elephant", isDone: false },
        { id: 'task-2', title: "Pet the milk", isDone: true }
    ]

    const deleteAllTasks = () => {
        console.log("All tasks have been deleted")
    }

    const deleteTask = (taskId) => {
        console.log(`Task with id: ${taskId} has been deleted`)
    }

    const addTask = () => {
        console.log(`Task with title has been added`)
    }

    const filterTasks = (query) => {
        console.log(`Search ${query}`)
    }

    const toggleTaskComplete = (taskId, isDone) => {
        console.log(`Task with id: ${taskId} was toggled. ${isDone}`)
    }

    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTaskForm addTask={addTask}/>
            <SearchTaskForm onSearchInput={filterTasks}/>
            <TodoInfo 
                totalTasks={tasks.length} 
                doneTasks={tasks.filter((task) => task.isDone === true).length}
                onDeleteAllTasksButtonClick={deleteAllTasks}
            />
            <TodoList 
                tasks={tasks}
                onDeleteTaskButtonClick={deleteTask}
                onTaskCompleteChange={toggleTaskComplete}
            />
        </div>
    )
}

export default Todo