"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface IErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: IErrorProps) {
  useEffect(() => {
    // Log target telemetry reports
    console.error("[Runtime Error Boundary Triggered]:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="max-w-md space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            System Alert
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-foreground font-display sm:text-4xl">
            Process Execution Halted
          </h1>
          <p className="text-muted-foreground text-sm">
            A runtime error occurred in the current pipeline. Our engineers have been notified.
          </p>
        </div>

        <div className="rounded-lg border border-border bg-muted/30 p-4 text-left font-mono text-xs text-muted-foreground">
          <p className="font-semibold text-destructive">Error Digest:</p>
          <p className="break-all mt-1">{error.message || "Unknown error payload"}</p>
          {error.digest && <p className="mt-2 text-[10px] opacity-75">Hash: {error.digest}</p>}
        </div>

        <div className="flex justify-center gap-4">
          <Button onClick={() => reset()} variant="default">
            Restart Pipeline
          </Button>
          <Button
            onClick={() => (window.location.href = "/")}
            variant="outline"
          >
            Return Home
          </Button>
        </div>
      </div>
    </div>
  );
}
