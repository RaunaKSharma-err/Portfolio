import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'success';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'border-border bg-surface-2 text-muted',
    accent: 'border-accent/40 bg-accent-soft text-accent',
    success: 'border-success/40 bg-success/10 text-success',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

interface TagProps {
  children: ReactNode;
  className?: string;
}

export function Tag({ children, className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-accent ${className}`}
    >
      {children}
    </span>
  );
}
