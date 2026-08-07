"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/providers/cursor-provider";
import { cn } from "@/lib/utils";

export function CustomCursor() {
  const { cursorType, label } = useCursor();
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 350, mass: 0.3 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY, isVisible]);

  if (cursorType === "hidden" || !isVisible) return null;

  const typeStyles = {
    default: "w-5 h-5 border border-primary bg-primary/10",
    hover: "w-12 h-12 border border-primary bg-primary/20",
    magnetic: "w-8 h-8 border-2 border-secondary bg-transparent",
    drag: "w-16 h-16 border border-primary bg-primary/10 after:content-['DRAG'] after:text-[10px] after:text-primary after:font-bold after:flex after:justify-center after:items-center after:h-full",
    text: "w-1 h-6 bg-primary border-none rounded-none",
  };

  return (
    <motion.div
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-1000 rounded-full transition-all duration-200 ease-out will-change-transform flex items-center justify-center",
        typeStyles[cursorType as keyof typeof typeStyles] || typeStyles.default
      )}
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  );
}
