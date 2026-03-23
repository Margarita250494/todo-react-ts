import clsx from 'clsx'
import type { TField } from '../utils/types.ts'


const Field = ({
                 className,
                 id,
                 label,
                 type = 'text',
                 onChange,
                 value
               }: TField) => {
  return (
    <div className={clsx('field', className)}>
      <label
        className="field__label"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        type={type}
        className="field__input"
        id={id}
        placeholder=" "
        autoComplete="off"
        onChange={onChange}
        value={value}
      />
    </div>
  );
};
export default Field;
