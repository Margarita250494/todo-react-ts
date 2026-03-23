import type { TTodoInfo } from '../utils/types.ts'
import { DeleteAll } from './icons.ts'

const TodoInfo = ({total, done, onDeleteAllTasks}: TTodoInfo) => {
  const hasTasks = total > 0
  return (
    <div className="todo__info">
      <div className="todo__total-tasks">Done {done} from {total}</div>
      {hasTasks && (
        <button
          className="todo__delete-all-button"
          type="button"
          onClick={onDeleteAllTasks}
        >
          <DeleteAll />
        </button>)}

    </div>
  );
};
export default TodoInfo;
