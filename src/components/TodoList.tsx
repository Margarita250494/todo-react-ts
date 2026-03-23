import type { TTodoList } from '../utils/types.ts'
import TodoItem from './TodoItem.tsx'

const TodoList = (
  {tasks, onDeleteTask, onTaskCompleteChange, filteredTasks}: TTodoList) => {
  const hasTask = tasks.length > 0
  const isEmptyFilteredTasks = filteredTasks?.length === 0
  if (!hasTask) {
    return (<div className="todo__empty-message">There are no tasks yet</div>)
  }
  if (isEmptyFilteredTasks && hasTask) {
    return (<div className="todo__empty-message">Tasks not found</div>)
  }
  return (
    <ul className="todo__list">
      {(filteredTasks ?? tasks).map((task) => (
        <TodoItem
          key={task.id}
          className="todo__item"
          {...task}
          onDeleteTask={onDeleteTask}
          onTaskCompleteChange={onTaskCompleteChange}
        />))}
    </ul>
  );
};
export default TodoList;
