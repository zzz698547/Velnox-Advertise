import { motion } from 'framer-motion';

export function LoadingScreen({ show }: { show: boolean }) {
  if (!show) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: 0.75 }}
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-ink-950"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 rounded-2xl border border-gold-300/30 bg-white/5 shadow-glow">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
            className="m-3 h-8 w-8 rounded-full border-2 border-gold-300 border-t-transparent"
          />
        </div>
        <p className="text-xs uppercase tracking-[0.45em] text-gold-200/70">Loading</p>
      </div>
    </motion.div>
  );
}
