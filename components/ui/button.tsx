import { cn } from '@/lib/utils';

export interface ButtonProps {
  variant?: 'default' | 'outline' | 'secondary';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
  asChild?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = 'default',
  size = 'default',
  className,
  asChild = false,
  children,
}: ButtonProps) {
  const variants = {
    default: 'bg-[var(--tf-accent)] text-white',
    outline: 'border border-[var(--tf-accent)] text-[var(--tf-accent)] hover:bg-[var(--tf-accent)] hover:text-white',
    secondary: 'bg-[var(--tf-card)] text-[var(--tf-fg)] hover:bg-[var(--tf-border)]',
  };

  const sizes = {
    default: 'py-2 px-4 text-sm',
    sm: 'py-1 px-3 text-xs',
    lg: 'py-3 px-8 text-base',
  };

  const cls = cn(
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tf-accent)] disabled:opacity-50 disabled:pointer-events-none',
    variants[variant],
    sizes[size],
    className
  );

  if (asChild) {
    const Component = children;
    return <Component cls={cls} />;
  }

  return <button className={cls}>{children}</button>;
}