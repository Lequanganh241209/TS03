interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div className={clsx('p-4 bg-gray-800 rounded-xl shadow-lg', className)}>
      {children}
    </div>
  );
}