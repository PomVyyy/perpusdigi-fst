import { motion } from 'motion/react';

interface AnimatedPageProps {
  children: React.ReactNode;
  className?: string;
}

export function AnimatedPage({ children, className = '' }: AnimatedPageProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{ flex: 1, display: 'flex', overflow: 'hidden' }}
    >
      {children}
    </motion.div>
  );
}

// For full-screen screen transitions (login ↔ app ↔ admin ↔ dosen)
export function AnimatedScreen({ children, screenKey }: { children: React.ReactNode; screenKey: string }) {
  return (
    <motion.div
      key={screenKey}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {children}
    </motion.div>
  );
}
