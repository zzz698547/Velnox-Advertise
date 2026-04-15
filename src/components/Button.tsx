import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

type BaseProps = {
  children: ReactNode;
  className?: string;
  icon?: boolean;
};

export function PrimaryButton({
  children,
  className = '',
  icon = true,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-gold-400 via-gold-300 to-gold-600 px-5 py-3 text-sm font-semibold text-ink-950 shadow-glow transition duration-300 hover:scale-[1.02] hover:brightness-110 ${className}`}
      {...props}
    >
      {children}
      {icon ? <ArrowRight size={16} /> : null}
    </button>
  );
}

export function SecondaryButton({
  children,
  className = '',
  icon = true,
  ...props
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] border border-white/12 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:border-gold-300/40 hover:bg-white/8 hover:text-gold-100 ${className}`}
      {...props}
    >
      {children}
      {icon ? <ArrowRight size={16} /> : null}
    </button>
  );
}

type LinkButtonProps = {
  to: string;
  children: ReactNode;
  className?: string;
};

export function ButtonLink({ to, children, className = '' }: LinkButtonProps) {
  return (
    <Link
      to={to}
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-[14px] bg-gradient-to-r from-gold-400 via-gold-300 to-gold-600 px-5 py-3 text-sm font-semibold text-ink-950 shadow-glow transition duration-300 hover:scale-[1.02] hover:brightness-110 ${className}`}
    >
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}
