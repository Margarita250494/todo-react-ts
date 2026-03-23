import type { ChangeEvent } from 'react'
import Field from './Field.tsx'

const SearchTaskForm = ({searchTask, setSearchTask}: {
  searchTask: string, setSearchTask: (event: string) => void
}) => {

  const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTask((event.target as HTMLInputElement).value)
  }
  return (
    <form
      className="todo__form"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <Field
        className="todo__field"
        id="search-task"
        label="Search task"
        value={searchTask}
        onChange={handleInput}
      />

    </form>
  );
};
export default SearchTaskForm;
