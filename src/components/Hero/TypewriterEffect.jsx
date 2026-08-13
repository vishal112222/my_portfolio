import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function TypewriterEffect({ words, typingSpeed = 100, deletingSpeed = 50, pauseDuration = 2000 }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;

    if (subIndex === words[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <div className="inline-flex items-center text-xl sm:text-2xl md:text-3xl font-semibold text-cyanAccent font-heading min-h-[40px]">
      <span>{words[index].substring(0, subIndex)}</span>
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
        className="ml-1 w-0.5 h-6 md:h-8 bg-cyanAccent inline-block rounded-full shadow-[0_0_8px_#06B6D4]"
      />
    </div>
  );
}
