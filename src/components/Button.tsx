import clsx from 'clsx'
import type { TButton } from '../utils/types.ts'

const Button = ({className, children, type = 'button'}: TButton) => {
  return (
    <button
      className={clsx('button', className)}
      type={type}
    >
      {children}
    </button>
  );
};
export default Button;

/*<Add className="button-submit" />*/