import { useState, useEffect } from 'react'
import AddTaskForm from './AddTaskForm.jsx'
import SearchTaskForm from './SearchTaskForm.jsx'
import TodoInfo from './TodoInfo.jsx'
import TodoList from './TodoList.jsx'

const Todo = () => {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');

        if (savedTasks) {
            return JSON.parse(savedTasks);
        }

        return [];
    });

    const [newTaskTitle, setNewTaskTitle] = useState('');

    const [searchQuery, setSearchQuery] = useState('');

    const deleteAllTasks = () => {
        const isConfirmed = confirm('You will delete all tasks it the list.\nAre you sure?');

        if (isConfirmed) {
            setTasks([]);
        }
    }

    const deleteTask = (taskId) => {
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    }

    const addTask = () => {
        console.log(`Task with title has been added`)
        if (newTaskTitle.trim().length > 0) {
            const newTask = {
                id: crypto?.randomUUID() ?? Date.now().toString(),
                title: newTaskTitle,
                isDone: false
            }

            setTasks([...tasks, newTask]);
            setNewTaskTitle('');
            setSearchQuery('');
        }
    }

    const toggleTaskComplete = (taskId, isDone) => {
        setTasks(
            tasks.map((task) => {
                if (task.id === taskId) {
                    return {...task, isDone};
                }

                return task;
            })
        )
    }

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const formattedSearchQuery = searchQuery.trim().toLowerCase();
    const filteredTasks = formattedSearchQuery.length > 0 
        ? tasks.filter(({ title }) => title.toLowerCase().includes(formattedSearchQuery)) 
        : null

    return (
        <div className="todo">
            <h1 className="todo__title">To Do List</h1>
            <AddTaskForm 
                addTask={addTask}
                newTaskTitle={newTaskTitle}
                setNewTaskTitle={setNewTaskTitle}
            />
            <SearchTaskForm 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
            />
            <TodoInfo 
                totalTasks={tasks.length} 
                doneTasks={tasks.filter((task) => task.isDone === true).length}
                onDeleteAllTasksButtonClick={deleteAllTasks}
            />
            <TodoList 
                tasks={tasks}
                filteredTasks={filteredTasks}
                onDeleteTaskButtonClick={deleteTask}
                onTaskCompleteChange={toggleTaskComplete}
            />
        </div>
    )
}

export default Todo