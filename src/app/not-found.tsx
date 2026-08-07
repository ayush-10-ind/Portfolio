"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="space-y-6 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="space-y-2"
        >
          <div className="flex justify-center">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              Error 404
            </span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground font-display sm:text-5xl">
            Route Unreachable
          </h1>
          <p className="text-muted-foreground text-sm max-w-sm mx-auto">
            The page you are looking for does not exist, has been migrated, or is under active engineering sprints.
          </p>
        </motion.div>

        {/* Decorative Grid Line Segment */}
        <div className="relative h-[1px] w-full bg-border">
          <div className="absolute left-1/2 top-0 h-[1px] w-1/4 -translate-x-1/2 bg-primary" />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center gap-4"
        >
          <Link href="/" className={cn(buttonVariants({ variant: "default" }))}>
            Return to System Hub
          </Link>
          <Link
            href="/contact"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            Contact Support
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
