import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

const styles: Record<Variant, string> = {
  primary:
    'bg-[var(--pink)] text-[var(--ink)] shadow-[var(--shadow)] hover:brightness-105 active:scale-[0.98]',
  secondary:
    'bg-white/80 text-[var(--ink)] border border-[rgba(92,74,58,0.12)] hover:bg-white',
  ghost: 'bg-transparent text-[var(--ink-soft)] hover:bg-black/5',
  danger: 'bg-[#f5d0d0] text-[#8a4040] hover:brightness-105',
};

export function Button({ variant = 'primary', className = '', children, ...rest }: Props) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
