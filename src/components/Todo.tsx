import { useEffect, useState } from 'react'
import { tasksData } from '../utils/data.ts'
import type { TTasks } from '../utils/types.ts'
import AddTaskForm from './AddTaskForm.tsx'
import SearchTaskForm from './SearchTaskForm.tsx'
import TodoInfo from './TodoInfo.tsx'
import TodoList from './TodoList.tsx'

const Todo = () => {
  const [tasks, setTasks] = useState<TTasks[]>(() => {
    const savedTasks = localStorage.getItem('tasks')
    if (savedTasks) {
      return JSON.parse(savedTasks)
    }
    return [tasksData]
  })
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [searchTask, setSearchTask] = useState('')
  const doneTasks = tasks.filter(({isDone}) => isDone).length
  const totalTasks = tasks.length
  const deleteAllTasks = () => {
    const isConfirm = confirm("Are you sure?")
    if (isConfirm) {
      setTasks([]) // empty array for our task -> delete all tasks
    }
    console.log('Delete All Tasks')
  }
  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id)) // we make our aray from id which we don't have in argument; if id is similar with id from argument we delete it
    console.log('Delete Task', id)
  }
  const toggleDoneTask = (id: string, isDone: boolean) => {
    setTasks(tasks.map((task) => {
      if (task.id === id) {
        return {...task, isDone}
      }
      return task
    }))
    console.log(`Task ${id} is ${isDone ? 'done task' : 'not done task'}`)
  }
  //query : text which we tipped

  const addTask = () => {
    if (newTaskTitle.trim().length > 0) {
      const newTask = {
        id: crypto?.randomUUID() ?? Date.now().toString(),
        title: newTaskTitle,
        isDone: false
      }
      setTasks([...tasks, newTask]) //...task -> prev state for our array , new state (new value)
      setNewTaskTitle('') // clear newTaskTitle
      setSearchTask('')
    }

  }

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const clearSearchTask = searchTask.trim().toLowerCase()
  const filteredTasks = clearSearchTask.length > 0
    ? tasks.filter(({title}) => title.toLowerCase().includes(clearSearchTask))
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
        searchTask={searchTask}
        setSearchTask={setSearchTask}
      />
      <TodoInfo
        total={totalTasks}
        done={doneTasks}
        onDeleteAllTasks={deleteAllTasks}
      />
      <TodoList
        tasks={tasks}
        onDeleteTask={deleteTask}
        onTaskCompleteChange={toggleDoneTask}
        filteredTasks={filteredTasks}
      />
    </div>
  );
};
export default Todo;
