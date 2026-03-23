import clsx from 'clsx'
import * as React from 'react'
import type { TTodoItem } from '../utils/types.ts'
import { Delete } from './icons.ts'

const TodoItem = ({
                    className,
                    id,
                    title,
                    isDone,
                    onDeleteTask,
                    onTaskCompleteChange
                  }: TTodoItem) => {
  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onTaskCompleteChange(id, event.target.checked)
  }
  return (
    <li className={clsx('todo-item', className)}>
      <input
        className="todo-item__checkbox"
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={onInputChange}
      />
      <label
        className="todo-item__label"
        htmlFor={id}
      >
        {title}
      </label>
      <button
        className="todo-item__delete-button"
        aria-label="Delete"
        title="Delete"
        onClick={() => onDeleteTask(id)}
      >
        <Delete />
      </button>
    </li>
  );
};
export default TodoItem;
