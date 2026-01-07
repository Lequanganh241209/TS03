import clsx from 'clsx';

interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function Button({ children, className, onClick }: ButtonProps) {
  return (
    <button
      className={clsx(
        'px-4 py-2 rounded-md font-semibold transition-colors',
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}