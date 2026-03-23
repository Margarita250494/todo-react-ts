import * as React from 'react'
import Button from './Button.tsx'
import Field from './Field.tsx'
import { Add } from './icons.ts'

const AddTaskForm = ({addTask, newTaskTitle, setNewTaskTitle}: {
  addTask: () => void,
  newTaskTitle: string,
  setNewTaskTitle: (value: string) => void
}) => {
  const onSubmit = (event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault()
    addTask()
  }
  return (
    <form
      className="todo__form"
      onSubmit={onSubmit}
    >
      <Field
        className="todo__field"
        label="New Task Title"
        id="new-task"
        value={newTaskTitle}
        onChange={(event) => setNewTaskTitle(event.target.value)}
      />
      <Button
        type="submit"
        children={<Add className="button-submit" />}
      />
    </form>
  );
};
export default AddTaskForm;
