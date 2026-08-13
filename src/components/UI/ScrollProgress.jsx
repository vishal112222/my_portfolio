import React from 'react';
import { motion } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <motion.div
        className="h-full bg-gradient-to-r from-electricBlue via-cyanAccent to-purpleAccent shadow-[0_0_12px_rgba(6,182,212,0.8)]"
        style={{ width: `${progress}%` }}
        transition={{ ease: 'easeOut', duration: 0.1 }}
      />
    </div>
  );
}
