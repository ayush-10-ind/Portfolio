import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('');
  const fullText = 'Initializing Portfolio...';

  // Progress counter simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 600); // Wait slightly after reaching 100%
          return 100;
        }
        // Random incremental steps for realistic load feel
        const increment = Math.floor(Math.random() * 12) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Typewriter effect for text
  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index < fullText.length) {
        setText((prev) => prev + fullText.charAt(index));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 60);

    return () => clearInterval(typeInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary/10 blur-[90px] animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full bg-secondary/5 blur-[70px]" />

      <div className="relative w-full max-w-sm flex flex-col items-center">
        {/* Sleek animated logo icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 mb-8"
        >
          <span className="font-heading text-2xl font-bold text-text select-none">AT</span>
        </motion.div>

        {/* Loading text with typewriter cursor */}
        <div className="h-6 mb-4">
          <span className="font-mono text-sm tracking-wider text-muted select-none">
            {text}
            <span className="animate-pulse font-bold text-primary">|</span>
          </span>
        </div>

        {/* Minimalist Progress Bar */}
        <div className="w-full h-[2px] bg-border rounded-full overflow-hidden mb-3 relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>

        {/* Progress Percentage */}
        <span className="font-mono text-xs text-muted tracking-widest">
          {progress.toString().padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
}
