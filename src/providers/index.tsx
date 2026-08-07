"use client";

import React, { Suspense } from "react";
import { ThemeProvider } from "./theme-provider";
import { LenisProvider } from "./lenis-provider";
import { CursorProvider } from "./cursor-provider";
import { AnalyticsProvider } from "./analytics-provider";
import { ToastProvider } from "./toast-provider";
import { ModalProvider } from "./modal-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LenisProvider>
        <CursorProvider>
          <Suspense fallback={<div className="hidden" />}>
            <AnalyticsProvider>
              <ToastProvider>
                <ModalProvider>{children}</ModalProvider>
              </ToastProvider>
            </AnalyticsProvider>
          </Suspense>
        </CursorProvider>
      </LenisProvider>
    </ThemeProvider>
  );
}
