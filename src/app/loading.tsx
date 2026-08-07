"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-modal flex flex-col items-center justify-center bg-background">
      <div className="relative flex flex-col items-center gap-4">
        {/* Animated Brand Logo Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-2xl font-bold tracking-tight text-foreground font-display"
        >
          VIKTRY<span className="text-primary">LABS</span>
        </motion.div>

        {/* Animated Line Loader */}
        <div className="relative h-[2px] w-32 overflow-hidden rounded-full bg-border">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-primary to-secondary"
          />
        </div>
      </div>
    </div>
  );
}
