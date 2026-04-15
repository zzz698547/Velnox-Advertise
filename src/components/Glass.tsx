import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

export function GlassCard({ children, className = '', hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`glass-panel rounded-[20px] ${className}`}
    >
      {children}
    </motion.div>
  );
}

type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-gold-200/75">{eyebrow}</p>
      <h2 className="font-display text-[2rem] font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-white/70 sm:text-lg">{description}</p>
    </div>
  );
}
