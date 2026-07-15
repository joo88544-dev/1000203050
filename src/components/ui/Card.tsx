import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

export default function Card({ children, className = '', delay = 0, hover = false }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      whileHover={hover ? { y: -2 } : undefined}
      className={`bg-white rounded-2xl shadow-card border border-safespace-purple-pale/40 ${className}`}
    >
      {children}
    </motion.div>
  );
}
