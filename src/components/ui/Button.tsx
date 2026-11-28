import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'outline' | 'ghost';

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-accent text-[#0A0E14] font-semibold hover:brightness-110 shadow-[0_0_24px_-6px_rgb(var(--c-accent)/0.5)]',
  outline:
    'border border-border bg-transparent text-text hover:border-accent hover:text-accent',
  ghost: 'bg-transparent text-muted hover:text-accent',
};

const baseClasses =
  'focus-ring inline-flex items-center justify-center gap-2 rounded px-5 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-60';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

interface LinkButtonProps {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  external?: boolean;
  'aria-label'?: string;
}

export function LinkButton({
  to,
  variant = 'primary',
  className = '',
  children,
  external,
  ...rest
}: LinkButtonProps) {
  const cls = `${baseClasses} ${variantClasses[variant]} ${className}`;
  if (external) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cls} {...rest}>
      {children}
    </Link>
  );
}
